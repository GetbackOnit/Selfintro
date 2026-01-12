
import { PortraitStyle, StyleOption } from './types';

export const STYLE_OPTIONS: StyleOption[] = [
  {
    id: PortraitStyle.MODERN_NAVY,
    label: '모던 네이비',
    description: '신뢰감을 주는 짙은 네이비 배경과 정장',
    color: 'bg-slate-800'
  },
  {
    id: PortraitStyle.CLASSIC_GRAY,
    label: '클래식 그레이',
    description: '깔끔하고 세련된 회색 스튜디오 배경',
    color: 'bg-gray-400'
  },
  {
    id: PortraitStyle.WARM_BEIGE,
    label: '웜 베이지',
    description: '부드럽고 따뜻한 인상을 주는 베이지 톤',
    color: 'bg-orange-100'
  },
  {
    id: PortraitStyle.WHITE_CLEAN,
    label: '화이트 클린',
    description: '가장 표준적인 깨끗한 흰색 배경',
    color: 'bg-white border'
  }
];

export const TRANSFORMATION_PROMPTS: Record<PortraitStyle, string> = {
  [PortraitStyle.MODERN_NAVY]: "Transform this person into a high-end professional resume photo. Change the background to a professional solid dark navy studio background. Dress the person in a formal dark business suit with a white shirt and a matching tie (if applicable) or a professional blazer. Ensure studio-quality lighting, high resolution, and a natural professional expression. Maintain the person's original facial features and identity perfectly.",
  [PortraitStyle.CLASSIC_GRAY]: "Transform this person into a professional studio resume photo. Change the background to a clean, neutral medium-gray studio background with soft lighting. Dress the person in professional business attire like a sharp suit or blazer. Improve skin texture and lighting to look like it was taken by a professional photographer. Keep the person's identity and facial features exactly the same.",
  [PortraitStyle.WARM_BEIGE]: "Create a professional and approachable resume portrait. Change the background to a warm beige studio backdrop. Dress the person in professional business-casual or formal attire. Use soft, flattering studio lighting to create a friendly yet professional image. Preserve the person's facial structure and features perfectly.",
  [PortraitStyle.WHITE_CLEAN]: "Generate a professional ID/Resume photo with a pure white background. Dress the person in a formal business suit or a clean professional blazer. Ensure high-quality studio lighting, sharp focus, and a clean professional look. The person's face and identity must remain unchanged and recognizable."
};
