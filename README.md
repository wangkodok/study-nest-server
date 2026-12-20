localhost에서 실행하는 것과 Vercel 배포하는 것과 실행하는 방식이 다르기 때문에 404 오류가 발생했다.

1. **vercel.json 삭제한다.** Vercel은 NestJS 프로젝트를 자동으로 인식하고 처리할 수 있다.  
2. **prisma.config.ts 파일 이름 수정한다.** 기본 규칙에 따라 자동으로 찾을 수 있도록 한다.  
3. **package.json에서 postinstall 추가한다.** "postinstall": "prisma generate"  
4. **.gitignore에서 dist 추가한다.**
