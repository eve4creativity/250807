import type { NextApiRequest, NextApiResponse } from 'next';
import OpenAI from 'openai';
import { AIBreakdownRequest, AIBreakdownResponse } from '@/types';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || '',
});

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<AIBreakdownResponse | { error: string }>
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { title, description, finalDueDate }: AIBreakdownRequest = req.body;

    if (!title || !finalDueDate) {
      return res.status(400).json({ error: 'Title and final due date are required' });
    }

    const prompt = `당신은 프로젝트 관리 전문가입니다. WBS(Work Breakdown Structure) 방법론을 사용하여 복잡한 태스크를 작은 단계로 분해해주세요.

프로젝트 정보:
- 제목: ${title}
- 설명: ${description || '없음'}
- 최종 마감일: ${finalDueDate}

다음 규칙을 따라 작은 단계들로 분해해주세요:
1. WBS 방법론을 적용하여 논리적이고 순차적인 단계로 나누기
2. 각 단계는 하루 또는 이틀 안에 완료 가능한 크기로 만들기
3. 최종 마감일을 고려하여 현실적인 일정으로 배분
4. 각 단계는 명확하고 실행 가능한 작업이어야 함
5. 5-15개의 단계로 분해 (프로젝트 복잡도에 따라)

JSON 형식으로만 응답해주세요:
{
  "subTasks": [
    {
      "title": "단계 제목",
      "description": "상세 설명",
      "scheduledDate": "YYYY-MM-DD",
      "order": 1
    }
  ]
}`;

    const completion = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: [
        {
          role: 'system',
          content: '당신은 WBS 전문가입니다. 항상 JSON 형식으로만 응답하세요.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      temperature: 0.7,
      max_tokens: 2000,
    });

    const responseText = completion.choices[0].message.content || '{}';
    const jsonMatch = responseText.match(/\{[\s\S]*\}/);
    const jsonText = jsonMatch ? jsonMatch[0] : responseText;
    const breakdown: AIBreakdownResponse = JSON.parse(jsonText);

    return res.status(200).json(breakdown);
  } catch (error) {
    console.error('Error breaking down task:', error);
    return res.status(500).json({ error: 'Failed to breakdown task' });
  }
}