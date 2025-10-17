import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File;
    
    if (!file) {
      return NextResponse.json(
        { error: 'No file provided' },
        { status: 400 }
      );
    }

    // Simulate AI analysis processing
    // In production, this would call your AI service
    await new Promise(resolve => setTimeout(resolve, 2000));

    const mockAnalysis = {
      contractId: `contract_${Date.now()}`,
      fileName: file.name,
      analysisDate: new Date().toISOString(),
      redFlags: [
        {
          clause: 'Section 4.2 - Liability',
          riskLevel: 'high',
          explanation: 'Unlimited liability clause detected. This could expose you to significant financial risk.',
        },
        {
          clause: 'Section 7.1 - Termination',
          riskLevel: 'medium',
          explanation: 'Ambiguous termination terms may lead to disputes.',
        },
      ],
      comparativeInsights: [
        {
          clause: 'Section 9.3 - Indemnification',
          deviation: 'Non-standard indemnification clause',
          recommendation: 'Consider revising to align with industry standards.',
        },
      ],
      simplifiedJargon: [
        {
          originalTerm: 'Force Majeure',
          plainExplanation: 'Unforeseeable circumstances that prevent someone from fulfilling a contract',
        },
      ],
      ambiguityIssues: [
        {
          clause: 'Section 3.1',
          issue: 'Vague delivery timeline',
          suggestion: 'Specify exact dates or timeframes',
        },
      ],
    };

    return NextResponse.json(mockAnalysis);
  } catch (error) {
    console.error('Analysis error:', error);
    return NextResponse.json(
      { error: 'Failed to analyze contract' },
      { status: 500 }
    );
  }
}
