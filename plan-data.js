// 주하·주호 플래너 교재·강의 자료 (화면 코드와 따로 둔 파일)
// 교재·강의 주소·학습 방법이 바뀌면 이 파일만 고치면 됩니다.
// 이 파일은 누구나 볼 수 있는 곳에 올라가니 이름·비밀번호·가족 코드 같은 개인정보는 넣지 마세요.
// link: EBS 강좌 상세 주소(12/25 EBS 초등 공식 사이트에서 확인). null이면 'EBS 초등' 첫 화면, nolink:true면 강의 버튼 없음.
window.PLAN_DATA={
 ver:'2026-12-26b',
 fallback:'https://primary.ebs.co.kr/',
 books:{
  // 12월(4-2 복습): 과목별 만점왕 강좌
  mjw42su:{name:'만점왕 수학 4-2',link:'https://primary.ebs.co.kr/course/view?courseId=100006221',how:'별표 5분 → 단원평가 30분 → 틀린 문제 ? 표시 5분 → ?가 3개 넘는 단원만 강의 20분'},
  mjw42ko:{name:'만점왕 국어 4-2',link:'https://primary.ebs.co.kr/course/view?courseId=100006257',how:'별표 5분 → 단원평가 30분 → 틀린 문제 ? 표시 5분 → ?가 3개 넘는 단원만 강의 20분'},
  mjw42sa:{name:'만점왕 사회 4-2',link:'https://primary.ebs.co.kr/course/view?courseId=100006223',how:'별표 5분 → 단원평가 30분 → 틀린 문제 ? 표시 5분 → ?가 3개 넘는 단원만 강의 20분'},
  mjw42gw:{name:'만점왕 과학 4-2',link:'https://primary.ebs.co.kr/course/view?courseId=100006225',how:'별표 5분 → 단원평가 30분 → 틀린 문제 ? 표시 5분 → ?가 3개 넘는 단원만 강의 20분'},
  // 방학(5-1 예습): 수학은 만점왕 수학 5-1, 국어·사회·과학은 만점왕 통합본 5-1 (70강)
  mjw51su:{name:'만점왕 수학 5-1',link:'https://primary.ebs.co.kr/course/view?courseId=100007146',how:'별표 문제 5분 → 강의 30분 → 개념책 20분 → 정리 5분'},
  mjw51th:{name:'만점왕 통합본 국어·사회·과학 5-1',link:'https://primary.ebs.co.kr/course/view?courseId=100007207',how:'별표 문제 5분 → 강의 30분 → 개념책 20분 → 정리 5분'},
  dok5:{name:'2022개정 4주 완성 독해력 5단계 (20강)',link:'https://primary.ebs.co.kr/course/view?courseId=100006270',how:'하루 4쪽. 글을 먼저 읽고 문제를 푼 뒤 강의로 확인해'},
  dok6:{name:'2022개정 4주 완성 독해력 6단계 (20강)',link:'https://primary.ebs.co.kr/course/view?courseId=100006271',how:'하루 4쪽. 글을 먼저 읽고 문제를 푼 뒤 강의로 확인해'},
  // 12/25 지영님 결정: 새 강좌(교재 『매일 쉬운 스토리 한국사 1』 한 강에 4쪽), 화·목 하루 1강
  hks:{name:'매일 쉬운 스토리 한국사① (30강)',link:'https://primary.ebs.co.kr/course/view?courseId=100007163',how:'강의 보고 교재 4쪽 풀기'},
  // 주호. lects: 강의 순서대로의 회차 번호(1강부터). 있으면 그날 회차로 바로 연다
  eohwiP:{name:'어휘가 문해력이다 P단계 (10강)',link:'https://primary.ebs.co.kr/course/view?courseId=100004667',how:'강의 보면서 교재 한 강',
   lects:['LS00000000152375818','LS00000000152375819','LS00000000152375820','LS00000000152375821','LS00000000152375822','LS00000000152375823','LS00000000152375824','LS00000000152375825','LS00000000152375826','LS00000000152375827']},
  eriP:{name:'ERI 독해가 문해력이다 P단계 (21강)',link:'https://primary.ebs.co.kr/course/view?courseId=100004431',how:'강의 보면서 교재 한 강'},
  ssgP:{name:'쓰기가 문해력이다 P단계 (20강)',link:'https://primary.ebs.co.kr/course/view?courseId=100004143',how:'강의 보면서 교재 한 강'},
  touch:{name:'Touch! 초등 영어 – 파닉스 (52강)',link:'https://primary.ebs.co.kr/course/view?courseId=10029514',how:'노래 따라 부르기',
   lects:['LS0000000010758105','LS0000000010758104','LS0000000010758103','LS0000000010758102','LS0000000010758101','LS0000000010758100','LS0000000010758099','LS0000000010758098','LS0000000010758097','LS0000000010758096','LS0000000010758095','LS0000000010758094','LS0000000010758093','LS0000000010758092','LS0000000010758091','LS0000000010758090','LS0000000010758089','LS0000000010758088','LS0000000010758087','LS0000000010758086','LS0000000010758085','LS0000000010758084','LS0000000010758083','LS0000000010758082','LS0000000010758081','LS0000000010758080','LS0000000010758079','LS0000000010758078','LS0000000010758077','LS0000000010758076','LS0000000010758075','LS0000000010758074','LS0000000010758073','LS0000000010758072','LS0000000010758071','LS0000000010758070','LS0000000010758069','LS0000000010758068','LS0000000010758067','LS0000000010758066','LS0000000010758065','LS0000000010758064','LS0000000010758063','LS0000000010758062','LS0000000010758061','LS0000000010758060','LS0000000010758059','LS0000000010758058','LS0000000010758057','LS0000000010758056','LS0000000010758055','LS0000000010758054']},
  // 주하 펀리딩(12/25 지영님): 강의는 아니고 EBS English 펀리딩 바로가기. 펭톡은 앱 전용이라 링크 없이 안내만
  funread:{name:'EBS English 펀리딩',link:'https://www.ebse.co.kr/apps/funReading/funMain.do',label:'펀리딩 바로가기'},
  pengtalk:{name:'AI 펭톡',link:null,nolink:true,app:'📱 AI 펭톡 앱에서 해요'},
  // 리틀송·펭톡은 EBS 초등 강좌가 아니라서 강의 버튼 없이 시작만
  little:{name:'리틀송·펭톡 파닉스',link:null,nolink:true,how:'노래 따라 부르기'}
 },
 // 주하 할 일 이름에 아래 글자가 들어 있으면 그 교재의 강의 버튼과 방법이 붙습니다. dec=12월 시간표, vac=겨울방학 시간표
 juha:[
  {has:'만점왕 수학',dec:'mjw42su',vac:'mjw51su'},
  {has:'만점왕 국어',dec:'mjw42ko',vac:'mjw51th'},
  {has:'만점왕 사회',dec:'mjw42sa',vac:'mjw51th'},
  {has:'만점왕 과학',dec:'mjw42gw',vac:'mjw51th'},
  {has:'독해력 5단계',vac:'dok5'},
  {has:'독해력 6단계',vac:'dok6'},
  {has:'한국사',vac:'hks'},
  {has:'펀리딩',dec:'funread',vac:'funread'},
  {has:'펭톡',dec:'pengtalk',vac:'pengtalk'}
 ],
 // 주호 8주 (12/28~2/19, 월~목 저녁 7:00~7:40). 쉬는 날은 index.html의 JH_OFF
 juho:{start:'2026-12-28',end:'2027-02-19',
  kor:{mw:[['1-5','eohwiP'],['6-8','eriP']],tt:'ssgP'},
  eng:{mw:'touch',tt:'touch'}
 }
};
