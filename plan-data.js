// 주하·주호 플래너 교재·강의 자료 (화면 코드와 따로 둔 파일)
// 교재·강의 주소·학습 방법이 바뀌면 이 파일만 고치면 됩니다.
// 이 파일은 누구나 볼 수 있는 곳에 올라가니 이름·비밀번호·가족 코드 같은 개인정보는 넣지 마세요.
// link: 확인된 EBS 강좌 상세 주소. 아직 확인 전이면 null로 두면 'EBS 초등' 첫 화면이 열립니다.
window.PLAN_DATA={
 ver:'2026-12-25',
 fallback:'https://primary.ebs.co.kr/',
 books:{
  mjw42:{name:'만점왕 4-2 (복습)',link:null,how:'별표 5분 → 단원평가 30분 → 틀린 문제 ? 표시 5분 → ?가 3개 넘는 단원만 강의 20분'},
  mjw51:{name:'만점왕 5-1',link:null,how:'별표 문제 5분 → 강의 30분 → 개념책 20분 → 정리 5분'},
  dok5:{name:'EBS 4주 완성 독해력 5단계',link:null,how:'하루 4쪽. 글을 먼저 읽고 문제를 푼 뒤 강의로 확인해'},
  ssg:{name:'쓰기가 문해력이다',link:null,how:'먼저 혼자 써 보고, 강의에서 고칠 점을 확인해'},
  hks:{name:'초등 스토리 한국사',link:null,how:'강의 20분 듣고 기억나는 사람 한 명 말해 보기'},
  eohwiP:{name:'어휘가 문해력이다 P단계',link:null,how:'강의 보면서 교재 한 강'},
  eriP:{name:'ERI 독해가 문해력이다 P단계',link:null,how:'강의 보면서 교재 한 강'},
  ssgP:{name:'쓰기가 문해력이다 P단계',link:null,how:'강의 보면서 교재 한 강'},
  touch:{name:'Touch! 파닉스',link:null,how:'노래 따라 부르기'},
  little:{name:'리틀송·펭톡 파닉스',link:null,how:'노래 따라 부르기'}
 },
 // 주하 할 일 이름에 아래 글자가 들어 있으면 그 교재의 강의 버튼과 방법이 붙습니다. dec=12월 시간표, vac=겨울방학 시간표
 juha:[
  {has:'만점왕',dec:'mjw42',vac:'mjw51'},
  {has:'독해력 5단계',vac:'dok5'},
  {has:'쓰기가 문해력이다',vac:'ssg'},
  {has:'한국사',vac:'hks'}
 ],
 // 주호 8주 (12/28~2/19, 월~목 저녁 7:00~7:40). 쉬는 날은 index.html의 JH_OFF
 juho:{start:'2026-12-28',end:'2027-02-19',
  kor:{mw:[['1-5','eohwiP'],['6-8','eriP']],tt:'ssgP'},
  eng:{mw:'touch',tt:'little'}
 }
};
