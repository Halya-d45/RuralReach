import api, { USE_MOCK_DATA } from './api';
import { SAMPLE_SCHEMES } from '../data/mockData';

/**
 * Eligibility Service — cleanly separated mock evaluator.
 * --------------------------------------------------------------------------
 * UI components NEVER contain hardcoded eligibility rules.
 *
 * Backend Integration Point (Member 2):
 *   POST /eligibility/check
 *   Request body:
 *     { age, state, district, occupation, annualIncome, educationLevel, socialCategory, gender }
 *   Expected response:
 *     Array of { scheme, status: 'potential' | 'partial' | 'unlikely', matchScore, matched, unmatched, notes }
 */

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const EDUCATION_RANK = {
  Primary: 1,
  Secondary: 2,
  'Higher Secondary': 3,
  Undergraduate: 4,
  Postgraduate: 5,
  Other: 0,
};

function evaluateSingleScheme(scheme, profile) {
  const rules = scheme.sampleRules || {};
  const matched = [];
  const unmatched = [];
  const notes = [];

  const age = Number(profile.age);
  const income = Number(profile.annualIncome);

  // 1. Age criterion
  if (typeof rules.minAge === 'number' && typeof rules.maxAge === 'number') {
    if (age >= rules.minAge && age <= rules.maxAge) {
      matched.push({
        en: `Age ${age} is within the sample range (${rules.minAge}–${rules.maxAge} years).`,
        te: `వయసు ${age} నమూనా పరిధి (${rules.minAge}–${rules.maxAge} సం.) లో ఉంది.`,
      });
    } else {
      unmatched.push({
        en: `Age ${age} is outside the sample range (${rules.minAge}–${rules.maxAge} years).`,
        te: `వయసు ${age} నమూనా పరిధి (${rules.minAge}–${rules.maxAge} సం.) వెలుపల ఉంది.`,
      });
    }
  }

  // 2. Occupation criterion
  if (Array.isArray(rules.occupations) && !rules.occupations.includes('Any')) {
    if (rules.occupations.includes(profile.occupation)) {
      matched.push({
        en: `Occupation "${profile.occupation}" matches the scheme target group.`,
        te: `వృత్తి "${profile.occupation}" ఈ పథక లక్ష్య సమూహానికి సరిపోతోంది.`,
      });
    } else {
      unmatched.push({
        en: `Targets ${rules.occupations.join(', ')} (selected: ${profile.occupation}).`,
        te: `ఈ పథకం ${rules.occupations.join(', ')} వారికి ఉద్దేశించబడింది.`,
      });
    }
  }

  // 3. Family income criterion
  if (typeof rules.maxIncome === 'number') {
    if (income <= rules.maxIncome) {
      matched.push({
        en: `Annual family income (₹${income.toLocaleString('en-IN')}) is within the sample threshold (₹${rules.maxIncome.toLocaleString('en-IN')}).`,
        te: `వార్షిక కుటుంబ ఆదాయం (₹${income.toLocaleString('en-IN')}) నమూనా పరిమితి (₹${rules.maxIncome.toLocaleString('en-IN')}) లోపు ఉంది.`,
      });
    } else {
      unmatched.push({
        en: `Annual family income (₹${income.toLocaleString('en-IN')}) exceeds the sample threshold (₹${rules.maxIncome.toLocaleString('en-IN')}).`,
        te: `వార్షిక కుటుంబ ఆదాయం (₹${income.toLocaleString('en-IN')}) నమూనా పరిమితి (₹${rules.maxIncome.toLocaleString('en-IN')}) కంటే ఎక్కువ.`,
      });
    }
  }

  // 4. Education level criterion
  if (Array.isArray(rules.educationLevels) && !rules.educationLevels.includes('Any')) {
    if (rules.educationLevels.includes(profile.educationLevel)) {
      matched.push({
        en: `Education level (${profile.educationLevel}) matches the sample criterion.`,
        te: `విద్యార్హత (${profile.educationLevel}) నమూనా నియమానికి సరిపోతోంది.`,
      });
    } else {
      const userRank = EDUCATION_RANK[profile.educationLevel] ?? 0;
      const minRuleRank = Math.min(...rules.educationLevels.map((lvl) => EDUCATION_RANK[lvl] ?? 0));
      unmatched.push({
        en: `Typically requires: ${rules.educationLevels.join(', ')} (selected: ${profile.educationLevel}).`,
        te: `సాధారణంగా అవసరమైన విద్యార్హత: ${rules.educationLevels.join(', ')}.`,
      });
      if (userRank > 0 && userRank < minRuleRank) {
        notes.push({
          en: 'You may become eligible for this category as you advance to higher classes.',
          te: 'తదుపరి తరగతులకు వెళ్ళినప్పుడు మీకు అర్హత లభించే అవకాశం ఉంది.',
        });
      }
    }
  }

  // 5. Gender criterion (only where scheme specifies Female)
  if (rules.gender && rules.gender !== 'Any') {
    if (profile.gender === rules.gender) {
      matched.push({
        en: `Gender matches this scheme's sample focus group (${rules.gender}).`,
        te: `ఈ పథక లక్ష్య సమూహానికి (${rules.gender}) సరిపోతోంది.`,
      });
    } else if (profile.gender === 'Any' || !profile.gender) {
      notes.push({
        en: `This sample guide is focused on ${rules.gender} applicants. Select gender to refine.`,
        te: `ఈ నమూనా గైడ్ ${rules.gender} దరఖాస్తుదారులపై దృష్టి సారిస్తుంది.`,
      });
      unmatched.push({
        en: `Requires ${rules.gender} applicant (not specified).`,
        te: `${rules.gender} దరఖాస్తుదారు కావాలి (పేర్కొనలేదు).`,
      });
    } else {
      unmatched.push({
        en: `Scheme sample focus is ${rules.gender} applicants.`,
        te: `ఈ నమూనా పథకం ${rules.gender} దరఖాస్తుదారులకు ఉద్దేశించబడింది.`,
      });
    }
  }

  // State/district verification reminder
  notes.push({
    en: `Official rules for ${profile.state}${profile.district ? ` (${profile.district})` : ''} may differ. Verify on the official portal.`,
    te: `${profile.state}${profile.district ? ` (${profile.district})` : ''} లోని అధికారిక నియమాలు మారవచ్చు. పోర్టల్‌లో తనిఖీ చేయండి.`,
  });

  if (profile.socialCategory && profile.socialCategory !== 'General') {
    notes.push({
      en: `Category "${profile.socialCategory}" noted — some state portals offer additional relaxations or priority quotas.`,
      te: `వర్గం "${profile.socialCategory}" నమోదైంది — కొన్ని రాష్ట్ర పథకాలలో అదనపు సడలింపులు ఉండవచ్చు.`,
    });
  }

  const totalChecks = matched.length + unmatched.length;
  const matchScore = totalChecks === 0 ? 100 : Math.round((matched.length / totalChecks) * 100);

  let status = 'unlikely';
  if (unmatched.length === 0) {
    status = 'potential';
  } else if (matchScore >= 50) {
    status = 'partial';
  }

  return {
    scheme,
    status,
    matchScore,
    matched,
    unmatched,
    notes,
  };
}

export async function checkEligibility(profile) {
  if (!USE_MOCK_DATA) {
    const response = await api.post('/eligibility/check', profile);
    return response.data;
  }

  await delay(300);

  const results = SAMPLE_SCHEMES.map((scheme) => evaluateSingleScheme(scheme, profile));

  const order = { potential: 0, partial: 1, unlikely: 2 };
  return results.sort((a, b) => {
    if (order[a.status] !== order[b.status]) return order[a.status] - order[b.status];
    return b.matchScore - a.matchScore;
  });
}

