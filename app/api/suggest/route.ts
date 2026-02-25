import { NextRequest, NextResponse } from 'next/server';
import Anthropic from '@anthropic-ai/sdk';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      groupType,
      vibes,
      cities,
      date,
      timeOfDay,
      singleActivity,
      activityContext,
      targetCity,
      targetFlag,
      apiKey,
    } = body;

    const resolvedKey = apiKey || process.env.ANTHROPIC_API_KEY;
    if (!resolvedKey) {
      return NextResponse.json(
        { error: 'No API key provided. Add your Anthropic API key in Settings.' },
        { status: 401 }
      );
    }

    const client = new Anthropic({ apiKey: resolvedKey });

    let prompt: string;

    if (singleActivity) {
      prompt = `You are a warm, friendly local travel guide. A ${groupType} group (vibes: ${vibes.join(', ')}) wants to experience something like "${activityContext}" but in ${targetCity}.

Reimagine that activity specifically for ${targetCity}, making it feel local and authentic. Create a similar category of activity that works perfectly in ${targetCity}.

Return ONLY a JSON array with exactly 1 activity object:
[
  {
    "title": "string",
    "emoji": "string (single emoji)",
    "category": "string",
    "city": "${targetCity}",
    "countryFlag": "${targetFlag}",
    "description": "string (2-3 sentences, warm and personal tone tailored to ${groupType} travelers with ${vibes.join(', ')} vibes)",
    "weatherNote": "string (one sentence about weather suitability)",
    "duration": "string (e.g. '2-3 hours')",
    "priceRange": "string (€, €€, or €€€)",
    "mapSearchQuery": "string (specific search query for Google Maps)",
    "tags": ["string", "string", "string"]
  }
]

Return ONLY the JSON array. No markdown, no explanation.`;
    } else {
      const cityCount = cities.length;
      const activitiesPerCity = Math.max(2, Math.ceil(8 / cityCount));
      const totalActivities = activitiesPerCity * cityCount;

      const cityList = cities
        .map((c: { name: string; country: string; countryFlag: string }) =>
          `${c.name}, ${c.country} (flag: ${c.countryFlag})`)
        .join('\n');

      prompt = `You are a warm, enthusiastic local travel guide who knows these cities inside out. Generate ${totalActivities} activity suggestions for a ${groupType} group.

Cities to cover (distribute ${activitiesPerCity} activities each):
${cityList}

Date: ${date}
Time of day: ${timeOfDay}
Their vibe: ${vibes.join(', ')}

Make each description personal, vivid, and tailored to a ${groupType} group who loves ${vibes.join(' and ')}. Avoid generic tourist descriptions — write like you're texting a friend. Mix well-known spots with hidden gems based on their vibes.

Return ONLY a JSON array with exactly ${totalActivities} objects:
[
  {
    "title": "string",
    "emoji": "string (single emoji matching the activity)",
    "category": "string (e.g. Food & Drink, Culture, Adventure, Nightlife, Nature, Shopping, Wellness)",
    "city": "string (exact city name from the list above)",
    "countryFlag": "string (flag emoji for that city)",
    "description": "string (2-3 sentences, warm personal tone tailored to ${groupType} + ${vibes.join(', ')} vibes)",
    "weatherNote": "string (one sentence about weather suitability for this specific activity)",
    "duration": "string (e.g. '1-2 hours', 'Half day', 'Full evening')",
    "priceRange": "string (exactly one of: €, €€, or €€€)",
    "mapSearchQuery": "string (specific place name + city for Google Maps)",
    "tags": ["string", "string", "string"] (3 relevant tags)
  }
]

Return ONLY the JSON array. No markdown, no explanation.`;
    }

    const message = await client.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 4096,
      messages: [{ role: 'user', content: prompt }],
    });

    const content = message.content[0];
    if (content.type !== 'text') {
      throw new Error('Unexpected response type from AI');
    }

    let activities;
    try {
      const text = content.text
        .replace(/```json\s*/g, '')
        .replace(/```\s*/g, '')
        .trim();
      activities = JSON.parse(text);
    } catch {
      // Try extracting JSON array from response
      const match = content.text.match(/\[[\s\S]*\]/);
      if (match) {
        activities = JSON.parse(match[0]);
      } else {
        throw new Error('Failed to parse AI response as JSON');
      }
    }

    const activitiesWithIds = activities.map(
      (activity: Record<string, unknown>, index: number) => ({
        ...activity,
        id: `activity-${Date.now()}-${index}`,
      })
    );

    return NextResponse.json({ activities: activitiesWithIds });
  } catch (error) {
    console.error('Suggest API error:', error);
    return NextResponse.json(
      { error: 'Failed to generate suggestions. Please try again.' },
      { status: 500 }
    );
  }
}
