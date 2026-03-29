import { NextRequest, NextResponse } from "next/server";
import { generateText } from "ai";

export const runtime = "edge";

export async function POST(req: NextRequest) {
  const {
    subject,
    knownFacts,
    primarySources,
    accusedParty,
    jurisdiction,
    tone,
  } = await req.json();

  const { text } = await generateText({
    model: (await import("@ai-sdk/deepseek")).deepseek("deepseek-chat"),
    prompt: `You are an experienced investigative journalist with a background in editorial law, source verification, and public records research. Generate a complete investigative report framework based on the following information.

INVESTIGATION DETAILS:
- Subject/Topic: ${subject}
- Known Facts: ${knownFacts}
- Primary Sources Available: ${primarySources}
- Accused Party / Organization: ${accusedParty || "To be determined"}
- Jurisdiction: ${jurisdiction || "General"}
- Report Tone: ${tone}

Generate a complete investigative report package including:

1. **Ledger / Executive Summary** (2-3 paragraphs)
   - What the investigation is about
   - What is alleged
   - Key findings at a glance

2. **Chronology of Events**
   - Date-ordered timeline of events
   - Gaps in the timeline marked clearly
   - Questions that need answers for each gap

3. **Claims Matrix**
   - Table of: Claim | Source | Evidence Type | Credibility Rating | Missing Evidence
   - Rate credibility: Corroborated / Partial / Uncorroborated / Disputed

4. **Source Matrix**
   - Who said what
   - Their potential biases or motivations
   - First-hand vs. second-hand information

5. **Counter-Narrative Analysis**
   - What other explanations could fit the facts
   - What the accused party's likely defense would be
   - What alternative theories to investigate

6. **Section-by-Section Narrative Draft**
   - Ledgraf (opening hook)
   - Body sections with placeholders for quotes/data
   - Editorial notes on sourcing needed

7. **FOIA Request Templates** (if applicable)
   - Federal/state FOIA request letters for relevant records
   - What to ask for and why

8. **Ethics Self-Assessment**
   - Accuracy checklist
   - Fairness checklist
   - Harm minimization considerations
   - Transparency of sources

Be rigorous, balanced, and journalism-standards compliant. Flag information that needs additional verification.`,
  });

  return NextResponse.json({ result: text });
}
