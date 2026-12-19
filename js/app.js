/* =========================================================================
   화공 자격증 CBT — 위험물기능사 · 위험물산업기사 · 위험물기능장 · 화학분석기사
   · 실제 공개 기출 회차 모의고사 / 랜덤 실전 모의고사 / 연습 모드
   · OMR 답안지 · 즉시 채점 · 과목(구간)별 정답률 · 오답노트 · 핵심 암기표
   · 실기(필답형·작업형) 자가채점 · 실기 오답노트
   ========================================================================= */
(function () {
  "use strict";

  /* ---------------------------------------------------------------- 데이터 */
  var ROUNDS = {
    jy: (window.CC_JY_ROUNDS || []).slice(),
    ng: (window.CC_NG_ROUNDS || []).slice(),
    gj: (window.CC_GJ_ROUNDS || []).slice(),
    ry: (window.CC_RY_ROUNDS || []).slice(),
    hg: (window.CC_HG_ROUNDS || []).slice(),
    sa: (window.CC_SA_ROUNDS || []).slice(),
    gs: (window.CC_GS_ROUNDS || []).slice(),
    wi: (window.CC_WI_ROUNDS || []).slice(),
    da: (window.CC_DA_ROUNDS || []).slice(),
    su: (window.CC_SU_ROUNDS || []).slice(),
    pw: (window.CC_PW_ROUNDS || []).slice()
  };

  var SUBJ_JY = [
    { id: 1, name: "1~20번 구간", short: "1~20" },
    { id: 2, name: "21~40번 구간", short: "21~40" },
    { id: 3, name: "41~60번 구간", short: "41~60" }
  ];
  var SUBJ_RY = [
    { id: 1, name: "1과목 · 화학분석 과정관리", short: "화학분석 과정관리" },
    { id: 2, name: "2과목 · 화학물질 특성분석", short: "화학물질 특성분석" },
    { id: 3, name: "3과목 · 화학물질 구조분석", short: "화학물질 구조분석" },
    { id: 4, name: "4과목 · 시험법 밸리데이션", short: "시험법 밸리데이션" },
    { id: 5, name: "5과목 · 환경·안전관리", short: "환경·안전관리" }
  ];

  /* 2023년 이후 화학분석기사 출제기준(4과목 × 20문항 = 80문항) 재배치 */
  var SUBJ_RY_OLD = [
    { id: 6, name: "구 1과목 · 일반화학", short: "일반화학" },
    { id: 7, name: "구 2과목 · 분석화학", short: "분석화학" },
    { id: 8, name: "구 3과목 · 기기분석I", short: "기기분석I" },
    { id: 9, name: "구 4과목 · 기기분석II", short: "기기분석II" }
  ];

  var SUBJ_RY_NEW = [
    { id: 1, name: "1과목 · 화학의 이해와 환경안전관리", short: "화학의 이해·환경안전", from: [5] },
    { id: 2, name: "2과목 · 분석계획수립과 분석화학기초", short: "분석계획·분석화학기초", from: [1, 4] },
    { id: 3, name: "3과목 · 화학물질특성분석", short: "화학물질특성분석", from: [2] },
    { id: 4, name: "4과목 · 화학물질구조 및 표면분석", short: "화학물질구조·표면분석", from: [3] }
  ];

  var SUBJ_NG = [
    { id: 1, name: "1과목 · 물질의 물리·화학적 성질", short: "물리·화학적 성질" },
    { id: 2, name: "2과목 · 화재예방과 소화방법", short: "화재예방·소화" },
    { id: 3, name: "3과목 · 위험물의 성질 및 취급", short: "성질·취급" }
  ];
  var SUBJ_GJ = [
    { id: 1, name: "1과목 · 화재이론 및 화재예방", short: "화재이론" },
    { id: 2, name: "2과목 · 위험물의 성질 및 제조소등 안전관리", short: "성질·안전관리" },
    { id: 3, name: "3과목 · 공업경영에 관한 사항", short: "공업경영" }
  ];

  var SUBJ_HG = [
    { id: 1, name: "1과목 · 공업합성", short: "공업합성" },
    { id: 2, name: "2과목 · 반응운전", short: "반응운전" },
    { id: 3, name: "3과목 · 단위공정관리", short: "단위공정관리" },
    { id: 4, name: "4과목 · 화공계측제어", short: "화공계측제어" }
  ];
  var SUBJ_SA = [
    { id: 1, name: "1과목 · 산업재해 예방 및 안전보건교육", short: "산업재해예방·교육" },
    { id: 2, name: "2과목 · 인간공학 및 위험성평가·관리", short: "인간공학·위험성평가" },
    { id: 3, name: "3과목 · 기계·기구 및 설비 안전관리", short: "기계·설비" },
    { id: 4, name: "4과목 · 전기설비 안전관리", short: "전기설비" },
    { id: 5, name: "5과목 · 화학설비 안전관리", short: "화학설비" },
    { id: 6, name: "6과목 · 건설공사 안전관리", short: "건설공사" }
  ];
  var SUBJ_GS = [
    { id: 1, name: "1과목 · 가스유체역학", short: "가스유체역학" },
    { id: 2, name: "2과목 · 연소공학", short: "연소공학" },
    { id: 3, name: "3과목 · 가스설비", short: "가스설비" },
    { id: 4, name: "4과목 · 가스안전관리", short: "가스안전관리" },
    { id: 5, name: "5과목 · 가스계측기기", short: "가스계측기기" }
  ];

  /* 2027.1.1 시행 출제기준(국가기술자격법 시행규칙 별표 8 · 고용노동부령 제483호) 과목 체계 */
  var SUBJ_SA_2027 = [
    { id: 1, name: "1과목 · 산업재해 예방 및 안전보건교육", short: "산업재해예방·교육", from: [1] },
    { id: 2, name: "2과목 · 인간공학 및 위험성평가·관리", short: "인간공학·위험성평가", from: [2] },
    { id: 3, name: "3과목 · 기계·기구 및 설비 안전관리", short: "기계·설비", from: [3] },
    { id: 4, name: "4과목 · 전기 및 화학설비 안전관리", short: "전기·화학설비", from: [4, 5] },
    { id: 5, name: "5과목 · 건설공사 안전관리", short: "건설공사", from: [6] }
  ];
  var SUBJ_GS_2027 = [
    { id: 1, name: "1과목 · 가스법령활용", short: "가스법령활용", from: [4] },
    { id: 2, name: "2과목 · 가스사고예방관리", short: "가스사고예방관리", from: [2] },
    { id: 3, name: "3과목 · 가스설비관리", short: "가스설비관리", from: [3] },
    { id: 4, name: "4과목 · 가스특성활용", short: "가스특성활용", from: [1, 5] }
  ];

  /* ===== 환경·위생 4종목 =====
     수록 기출은 2020~2022년 시행분이라 모두 개편 전 과목 구성입니다.
     현행 출제기준 과목은 이동이 아니라 기출 과목을 다시 묶어 만듭니다. */
  var SUBJ_WI = [
    { id: 1, name: "1과목 · 산업위생학개론", short: "산업위생학개론" },
    { id: 2, name: "2과목 · 작업위생측정 및 평가", short: "작업위생측정·평가" },
    { id: 3, name: "3과목 · 작업환경관리대책", short: "작업환경관리대책" },
    { id: 4, name: "4과목 · 물리적유해인자관리", short: "물리적유해인자" },
    { id: 5, name: "5과목 · 산업독성학", short: "산업독성학" }
  ];

  var SUBJ_DA = [
    { id: 1, name: "1과목 · 대기오염 개론", short: "대기오염개론" },
    { id: 2, name: "2과목 · 연소공학", short: "연소공학" },
    { id: 3, name: "3과목 · 대기오염 방지기술", short: "대기오염방지기술" },
    { id: 4, name: "4과목 · 대기오염 공정시험기준", short: "대기오염공정시험" },
    { id: 5, name: "5과목 · 대기환경관계법규", short: "대기환경관계법규" }
  ];
  var SUBJ_DA_2026 = [
    { id: 1, name: "1과목 · 대기환경관리", short: "대기환경관리", from: [1, 5] },
    { id: 2, name: "2과목 · 연소공학", short: "연소공학", from: [2] },
    { id: 3, name: "3과목 · 대기오염방지기술", short: "대기오염방지기술", from: [3] },
    { id: 4, name: "4과목 · 대기오염공정시험기준", short: "대기오염공정시험", from: [4] }
  ];

  var SUBJ_SU = [
    { id: 1, name: "1과목 · 수질오염개론", short: "수질오염개론" },
    { id: 2, name: "2과목 · 상하수도계획", short: "상하수도계획" },
    { id: 3, name: "3과목 · 수질오염방지기술", short: "수질오염방지기술" },
    { id: 4, name: "4과목 · 수질오염 공정시험기준", short: "수질오염공정시험" },
    { id: 5, name: "5과목 · 수질환경관계법규", short: "수질환경관계법규" }
  ];
  var SUBJ_SU_2025 = [
    { id: 1, name: "1과목 · 수질오염개론", short: "수질오염개론", from: [1, 5] },
    { id: 2, name: "2과목 · 상하수도계획", short: "상하수도계획", from: [2] },
    { id: 3, name: "3과목 · 수질오염방지기술", short: "수질오염방지기술", from: [3] },
    { id: 4, name: "4과목 · 수질오염 공정시험기준", short: "수질오염공정시험", from: [4] }
  ];

  var SUBJ_PW = [
    { id: 1, name: "1과목 · 폐기물 개론", short: "폐기물개론" },
    { id: 2, name: "2과목 · 폐기물 처리기술", short: "폐기물처리기술" },
    { id: 3, name: "3과목 · 폐기물 소각 및 열회수", short: "소각및열회수" },
    { id: 4, name: "4과목 · 폐기물 공정시험기준", short: "폐기물공정시험" },
    { id: 5, name: "5과목 · 폐기물 관계법규", short: "폐기물관계법규" }
  ];
  var SUBJ_PW_2026 = [
    { id: 1, name: "1과목 · 폐기물 개론", short: "폐기물개론", from: [1, 5] },
    { id: 2, name: "2과목 · 폐기물 재활용 및 자원화 기술", short: "재활용·자원화", from: [2] },
    { id: 3, name: "3과목 · 폐기물 처분 기술", short: "폐기물처분", from: [3] },
    { id: 4, name: "4과목 · 폐기물공정 시험기준", short: "폐기물공정시험", from: [4] }
  ];

  var SCHED_2027 = { from: "2027-01-05", to: "2027-01-08", label: "2027년 1회 원서접수" };
  var SCHED_2027_B = { from: "2027-01-18", to: "2027-01-21", label: "2027년 1회 원서접수" };

  var CERT = {
    jy: {
      id: "jy", name: "위험물기능사", en: "Craftsman Hazardous Material", mark: "危",
      rounds: ROUNDS.jy, total: 60, minutes: 60,
      subjects: SUBJ_JY, allSubjects: SUBJ_JY, subjectWord: "구간",
      pass: { score: 60, each: 0 },
      passNote: "100점 만점 60점 이상(36문항) · 과락 없음",
      perNote: "위험물기능사는 단일 과목·과락 없음",
      schedule: SCHED_2027,
      method: "객관식 4지 택일 · 60문항 · 60분",
      basis: "2025.1.1~2029.12.31 출제기준 · 단일 과목(위험물의 성질 및 안전관리)",
      roundSub: "단일 과목",
      mockDesc: "전 회차에서 구간별로 고르게 60문항을 뽑아 실전처럼 풉니다.",
      silgiWork: false,
      silgiLead: "반응식, 계산, 법령·시설, 소화설비, 성질·품명, 작업형 6개 영역을 영역별·회차별·랜덤으로 풀 수 있습니다.",
      memoDesc: "유별 지정수량·성질·소화방법·시설 수치를 시험 직전에 훑습니다.",
      notice: "<b>법령·수치 문항은 출제 당시 기준입니다.</b> 지정수량·시설 수치가 걸린 문항에는 「법령·수치 참고」 배지가 붙습니다. 2024. 7. 31. 시행령 별표 1 개정 이후 달라진 값이 있으니 암기표의 <b>현행 기준</b>을 우선하고 응시 전 국가법령정보센터에서 확인하세요. 2025년 이후 출제기준은 <b>단일 과목(위험물의 성질 및 안전관리)</b>이며 과락이 없습니다."
    },
    ng: {
      id: "ng", name: "위험물산업기사", en: "Industrial Engineer Hazardous Material", mark: "産",
      rounds: ROUNDS.ng, total: 60, minutes: 90,
      subjects: SUBJ_NG, allSubjects: SUBJ_NG, subjectWord: "과목",
      pass: { score: 60, each: 40 },
      passNote: "평균 60점 이상 + 과목별 40점 이상",
      perNote: "과목별 40점 미만이면 불합격",
      schedule: SCHED_2027_B,
      method: "객관식 4지 택일 · 3과목 60문항 · 90분",
      basis: "2025년 개편 출제기준 · 3과목(물질의 물리·화학적 성질 / 화재예방과 소화방법 / 위험물의 성질 및 취급)",
      roundSub: "3과목 60문항",
      mockDesc: "전 회차에서 3과목별 20문항씩 고르게 뽑아 실전과 같은 60문항을 구성합니다.",
      silgiWork: false,
      silgiLead: "반응식, 계산, 법령·시설, 소화설비, 성질·품명 5개 영역을 영역별·회차별·랜덤으로 풀 수 있습니다.",
      memoDesc: "3과목 핵심(지정수량·성질·소화·시설 수치·계산 공식)을 시험 직전에 훑습니다.",
      notice: "<b>수록 기출은 2008~2020년 시행 공개 기출 35회차 2,100문항입니다.</b> 필기는 <b>3과목 60문항·90분</b>이며 과목별 40점 미만이면 불합격입니다. 실기는 <b>필답형(위험물 취급 실무, 2시간·100점)</b>으로 치러지고 60점 이상이 합격입니다. 실기 복원 문항은 2023~2026년 시행 회차(2026년 제1~3회 포함)를 바탕으로 정리했습니다."
    },
    gj: {
      id: "gj", name: "위험물기능장", en: "Master Craftsman Hazardous Material", mark: "匠",
      rounds: ROUNDS.gj, total: 60, minutes: 60,
      subjects: SUBJ_GJ, allSubjects: SUBJ_GJ, subjectWord: "과목",
      pass: { score: 60, each: 0 },
      passNote: "100점 만점 60점 이상 · 과락 없음",
      perNote: "기능장은 과락 없이 60점 이상이면 합격",
      schedule: SCHED_2027,
      method: "객관식 4지 택일 · 3과목 60문항 · 60분",
      basis: "3과목(화재이론 및 화재예방 / 위험물의 성질 및 제조소등 안전관리 / 공업경영에 관한 사항)",
      roundSub: "3과목 60문항",
      mockDesc: "전 회차에서 3과목별 20문항씩 고르게 뽑아 60문항을 구성합니다.",
      silgiWork: true,
      silgiLead: "필답형·작업형 375문항(제47~80회 공개 복원)을 반응식, 계산, 법령·시설, 소화설비, 성질·품명, 작업형 6개 영역과 회차별 세트로 풀 수 있습니다.",
      memoDesc: "화재이론·성질·시설 수치에 더해 공업경영 공식까지 정리했습니다.",
      notice: "<b>필기는 공개 기출 8회차(54~61회) 480문항 + 최근 회차 복원 116문항입니다.</b> 복원 회차는 응시자 복원 CBT와 기출풀이 해설을 대조해 정리했고, 실제 시험보다 문항 수가 적습니다. 이미지 보기가 유실된 2문항은 제외했습니다. 실기는 공개 복원 문항에 회차별 기출 요약(2009~2026년)을 더하고, 제68~72회·제76회 실기 복원 누락분 42문항과 제79·80회(2026년) 복원 보충 11문항을 더해 <b>375문항</b>을 수록했습니다. 3과목 공업경영은 생산관리·품질관리·원가·작업관리에서 고르게 출제됩니다."
    },
    ry: {
      id: "ry", name: "화학분석기사", en: "Engineer Chemical Analysis", mark: "분",
      rounds: ROUNDS.ry, total: 100, minutes: 150,
      subjects: SUBJ_RY, allSubjects: SUBJ_RY.concat(SUBJ_RY_OLD), subjectWord: "과목",
      pass: { score: 60, each: 40 },
      passNote: "평균 60점 이상 + 과목별 40점 이상",
      perNote: "과목별 40점 미만이면 불합격",
      schedule: SCHED_2027_B,
      method: "객관식 4지 택일 · 신 8회차 + 구 22회차 2,560문항",
      basis: "신 기출은 2020~2022년 시행분(5과목 100문항), 구 기출은 2006~2019년 시행분(4과목 80문항). 2023년 이후는 4과목 80문항·120분",
      roundSub: "",
      mockDesc: "수록 기출에서 과목별로 고르게 뽑습니다. 기출 구성(5과목 100문항)과 2023년 이후 출제기준(4과목 80문항) 중 골라 풉니다.",
      silgiWork: true,
      silgiLead: "적정·조제, 계산·통계, 분광·구조, 기기분석, 크로마토그래피, 작업형 6개 영역을 영역별·회차별·랜덤으로 풀 수 있습니다.",
      memoDesc: "기기분석·적정·분광법·통계 공식을 시험 직전에 훑습니다.",
      notice: "<b>수록 기출은 2020~2022년 시행 8회차(5과목 100문항)와 2006~2019년 시행 구 화학분석기사 22회차(4과목 80문항)입니다.</b> 2023년 이후 출제기준은 <b>4과목 · 80문항 · 120분</b>(화학의 이해와 환경안전관리 / 분석계획수립과 분석화학기초 / 화학물질특성분석 / 화학물질구조 및 표면분석)으로 바뀌었습니다. 실전 모의고사에서 <b>현행 4과목 80문항</b> 구성을 따로 제공합니다."
    },
    hg: {
      id: "hg", name: "화공기사", en: "Engineer Chemical Engineering", mark: "工",
      rounds: ROUNDS.hg, total: 80, minutes: 120,
      subjects: SUBJ_HG, allSubjects: SUBJ_HG, subjectWord: "과목",
      pass: { score: 60, each: 40 },
      passNote: "평균 60점 이상 + 과목별 40점 이상",
      perNote: "과목별 40점 미만이면 불합격",
      schedule: SCHED_2027_B,
      method: "객관식 4지 택일 · 4과목 80문항 · 120분",
      basis: "2022.1.1~2026.12.31 출제기준 · 4과목(공업합성 / 반응운전 / 단위공정관리 / 화공계측제어)",
      roundSub: "4과목 80문항",
      mockDesc: "전 회차에서 4과목별 20문항씩 고르게 뽑아 실전과 같은 80문항을 구성합니다.",
      silgiWork: true,
      silgiLead: "필답형 계산(물질·에너지수지, 열·유체, 분리공정, 반응기)과 계측·제어, 작업형 절차를 49문항으로 영역별로 풀 수 있습니다.",
      memoDesc: "단위조작·반응공학 공식과 대표 공업공정, 계측제어 핵심을 시험 직전에 훑습니다.",
      notice: "<b>2022년 1월 1일부터 화공기사 필기는 4과목 80문항·120분</b>으로 바뀌었습니다. 수록 기출은 신 출제기준 시행 이후 2회차(2022년)와 그 이전 5과목 14회차이며, 5과목 회차는 공식 매핑(화공열역학·반응공학 → 반응운전, 단위조작·화학공업양론 → 단위공정관리, 공정제어 → 화공계측제어, 공업화학 → 공업합성)에 따라 4과목으로 재배치했습니다. 실기는 <b>필답형 2시간 + 작업형 4시간</b> 복합형이며 100점 만점 60점 이상이 합격입니다. 실기 문항은 공개 문제지가 아니라 출제기준·출제유형을 바탕으로 정리한 것입니다. 2024년 제1회 출제유형(펌프·반응기·추출·건조·압축기) 9문항을 더해 <b>49문항</b>으로 보강했고, 계산 문항의 수치는 직접 검산했습니다."
    },
    sa: {
      id: "sa", name: "산업안전기사", en: "Engineer Industrial Safety", mark: "安",
      rounds: ROUNDS.sa, total: 120, minutes: 180,
      subjects: SUBJ_SA, allSubjects: SUBJ_SA, subjectWord: "과목",
      pass: { score: 60, each: 40 },
      passNote: "평균 60점 이상 + 과목별 40점 이상",
      perNote: "과목별 40점 미만이면 불합격",
      schedule: SCHED_2027_B,
      reform: "2027.1.1 개편 · 5과목 100문항·150분",
      method: "객관식 4지 택일 · 5과목 100문항 · 150분 (2027.1.1~)",
      basis: "2027.1.1~2029.12.31 출제기준 · 5과목(산업재해예방 및 안전보건교육 / 인간공학 및 위험성평가·관리 / 기계·기구 및 설비 안전관리 / 전기 및 화학설비 안전관리 / 건설공사 안전관리). 수록 기출은 2024~2026 출제기준의 6과목 구성",
      roundSub: "6과목 120문항 (2026 기준 기출)",
      mockDesc: "2026년까지 시행분 기출 구성(6과목 120문항·180분)과 2027년 개편 구성(5과목 100문항·150분) 중 골라 풉니다.",
      silgiWork: true,
      silgiLead: "필답형 122문항(2025년 제1~3회·2026년 제1~3회 복원 포함)을 안전관리·법규, 인간공학·위험성평가, 기계안전, 전기안전, 화학설비안전, 건설안전, 작업형 7개 영역과 회차별 세트로 풀 수 있습니다.",
      memoDesc: "법규 기준값·설비별 방호장치·과목별 출제 포인트를 시험 직전에 훑습니다.",
      notice: "<b>2027년 1월 1일 시행분부터 산업안전기사 필기는 5과목 100문항·150분</b>입니다(2026년까지는 6과목 120문항·180분). 기존 4과목 전기설비 안전관리와 5과목 화학설비 안전관리가 <b>4과목 「전기 및 화학설비 안전관리」 한 과목(20문항)</b>으로 합쳐지고, 건설공사 안전관리가 5과목으로 당겨집니다(2027.1.1~2029.12.31 출제기준, 국가기술자격법 시행규칙 별표 8 · 고용노동부령 제483호). 합격기준은 과목당 40점 이상·평균 60점 이상 그대로이고, 전기·화학 과락은 통합 과목 점수 하나로 판정합니다. 아래 기출 회차는 2026년까지 시행분의 6과목 구성이라 과목 표기가 기출 당시 기준이며, <b>실전 랜덤 모의고사에서 2027 개편 5과목 구성(100문항·150분)</b>을 따로 풀 수 있습니다. 실기는 <b>산업안전관리실무</b> 복합형(필답형 90분 55점 + 작업형 45점)으로 치르고 100점 만점 60점 이상이 합격이며, 2027 개편에서 바뀌지 않습니다. <b>실기 122문항</b>은 출제유형 40문항에 2025년 제1~3회·2026년 제1~2회 필답형 복원 66문항과 2026년 제3회 필답형 복원 재구성 13문항, 2026년 제3회 작업형 복원 재구성 3문항을 더해 영역별·회차별로 합쳤고, 복원 문항의 법령 수치는 2026년 현행 기준으로 다시 확인했습니다."
    },
    gs: {
      id: "gs", name: "가스기사", en: "Engineer Gas", mark: "瓦",
      rounds: ROUNDS.gs, total: 100, minutes: 150,
      subjects: SUBJ_GS, allSubjects: SUBJ_GS, subjectWord: "과목",
      pass: { score: 60, each: 40 },
      passNote: "평균 60점 이상 + 과목별 40점 이상",
      perNote: "과목별 40점 미만이면 불합격",
      schedule: SCHED_2027_B,
      reform: "2027.1.1 개편 · 4과목 80문항·120분",
      method: "객관식 4지 택일 · 4과목 80문항 · 120분 (2027.1.1~)",
      basis: "2027.1.1~2029.12.31 출제기준 · 4과목(가스법령활용 / 가스사고예방관리 / 가스설비관리 / 가스특성활용). 수록 기출은 2024~2026 출제기준의 5과목 구성",
      roundSub: "5과목 100문항 (2026 기준 기출)",
      mockDesc: "2026년까지 시행분 기출 구성(5과목 100문항·150분)과 2027년 개편 구성(4과목 80문항·120분) 중 골라 풉니다.",
      silgiWork: true,
      silgiLead: "필답형·작업형 65문항(2022년 제3회·2026년 제3회 복원 포함)을 가스설비, 연소·폭발, 가스안전관리, 계측·제어, 작업형 5개 영역과 회차별 세트로 풀 수 있습니다.",
      memoDesc: "연소 계산·폭발범위·설비별 안전장치·계측기기 원리를 시험 직전에 훑습니다.",
      notice: "<b>2027년 1월 1일 시행분부터 가스기사 필기는 4과목 80문항·120분</b>입니다(2026년까지 5과목 100문항·150분). 과목명은 <b>가스법령활용 / 가스사고예방관리 / 가스설비관리 / 가스특성활용</b>으로 모두 바뀌고, 가스유체역학·연소공학·가스계측기기는 독립 과목에서 사라져 새 과목 안으로 들어갑니다(2027.1.1~2029.12.31 출제기준, 국가기술자격법 시행규칙 별표 8 · 고용노동부령 제483호). 합격기준은 과목당 40점 이상·평균 60점 이상 그대로입니다. 아래 기출 회차는 2026년까지 시행분의 5과목 구성이라 과목 표기가 기출 당시 기준이며, <b>실전 랜덤 모의고사에서 2027 개편 4과목 구성(80문항·120분)</b>을 따로 풀 수 있습니다. 2027 모의고사의 과목별 문항 배치는 수록 기출을 새 과목 체계로 다시 묶은 근사 구성이므로, 세부 출제 범위는 큐넷 2027~2029 출제기준 원문으로 확인하세요. 실기는 <b>가스 실무</b> 복합형(필답형 60점 + 작업형 40점)으로 치르고 100점 만점 60점 이상이 합격입니다. 2024년부터는 필답형과 동영상(작업형) 시험일이 분리 시행됩니다. <b>실기 65문항</b>은 출제유형 30문항에 2022년 제3회 필답형·작업형 복원 20문항과 2026년 제3회 필답형 복원 15문항을 더한 것입니다."
    },
    wi: {
      id: "wi", name: "산업위생관리기사", en: "Engineer Industrial Hygiene", mark: "衛",
      rounds: ROUNDS.wi, total: 100, minutes: 150,
      subjects: SUBJ_WI, allSubjects: SUBJ_WI, subjectWord: "과목",
      pass: { score: 60, each: 40 },
      passNote: "평균 60점 이상 + 과목별 40점 이상",
      perNote: "과목별 40점 미만이면 불합격",
      schedule: SCHED_2027_B,
      method: "객관식 4지 택일 · 5과목 100문항 · 150분",
      basis: "2026.1.1~2027.12.31 출제기준 · 5과목(산업위생학개론 / 작업위생측정 및 평가 / 작업환경관리대책 / 물리적유해인자관리 / 산업독성학)",
      roundSub: "5과목 100문항",
      mockDesc: "전 회차에서 5과목별 20문항씩 고르게 뽑아 실전과 같은 100문항을 구성합니다.",
      silgiWork: false,
      silgiLead: "환기·설비, 측정·분석, 평가·통계, 작업환경관리, 독성·건강관리 5개 영역 60문항을 영역별·랜덤으로 풀 수 있습니다.",
      memoDesc: "환기 공식·허용기준·측정 절차·독성 수치를 시험 직전에 훑습니다.",
      notice: "<b>수록 기출은 2020~2022년 시행 공개 기출 8회차 800문항입니다.</b> 필기는 <b>5과목 100문항·150분</b>이고 과목별 40점 미만이면 불합격입니다. 실기는 <b>작업환경관리 실무</b> 필답형(3시간·100점)으로 치르고 60점 이상이 합격입니다. 노출기준·측정·환기 계산은 출제 당시 기준이므로 응시 전 <b>고용노동부 고시(화학물질 및 물리적 인자의 노출기준)</b>와 산업안전보건법 시행규칙의 현행 조문을 확인하세요. 800문항 모두 해설을 수록했습니다."
    },
    da: {
      id: "da", name: "대기환경기사", en: "Engineer Air Environment", mark: "氣",
      rounds: ROUNDS.da, total: 100, minutes: 150,
      subjects: SUBJ_DA, allSubjects: SUBJ_DA, subjectWord: "과목",
      pass: { score: 60, each: 40 },
      passNote: "평균 60점 이상 + 과목별 40점 이상",
      perNote: "과목별 40점 미만이면 불합격",
      schedule: SCHED_2027_B,
      reform: "2026.1.1 개편 · 4과목 80문항·120분",
      reformTag: "2026 개편",
      method: "객관식 4지 택일 · 4과목 80문항 · 120분 (2026.1.1~)",
      basis: "2026.1.1~2030.12.31 출제기준 · 4과목(대기환경관리 / 연소공학 / 대기오염방지기술 / 대기오염공정시험기준). 수록 기출은 2025년까지의 5과목 구성",
      roundSub: "5과목 100문항 (2025년까지 기출)",
      mockDesc: "2025년까지 기출 구성(5과목 100문항·150분)과 2026년 개편 구성(4과목 80문항·120분) 중 골라 풉니다.",
      silgiWork: false,
      silgiLead: "연소계산, 집진·방지기술, 확산·연돌, 공정시험, 법규·관리 5개 영역 60문항을 영역별·랜덤으로 풀 수 있습니다.",
      memoDesc: "연소·집진 공식과 배출허용기준·공정시험 수치를 시험 직전에 훑습니다.",
      notice: "<b>2026년 1월 1일 시행분부터 대기환경기사 필기는 4과목 80문항·120분</b>입니다(2025년까지는 5과목 100문항·150분). 대기오염개론과 대기환경관계법규가 <b>1과목 「대기환경관리」</b>로 묶이고, 연소공학·대기오염방지기술·대기오염공정시험기준은 그대로 남습니다. 아래 기출 회차는 2025년까지 시행분의 5과목 구성이라 과목 표기가 기출 당시 기준이며, <b>실전 랜덤 모의고사에서 2026 개편 4과목 구성(80문항·120분)</b>을 따로 풀 수 있습니다. 실기는 <b>대기오염관리 실무</b> 필답형(3시간·100점)으로 치르고 60점 이상이 합격이며 작업형은 없습니다. 배출허용기준·법령 문항은 출제 당시 조문이므로 응시 전 국가법령정보센터의 현행 대기환경보전법을 확인하세요. 800문항 모두 해설을 수록했습니다."
    },
    su: {
      id: "su", name: "수질환경기사", en: "Engineer Water Quality", mark: "水",
      rounds: ROUNDS.su, total: 100, minutes: 150,
      subjects: SUBJ_SU, allSubjects: SUBJ_SU, subjectWord: "과목",
      pass: { score: 60, each: 40 },
      passNote: "평균 60점 이상 + 과목별 40점 이상",
      perNote: "과목별 40점 미만이면 불합격",
      schedule: SCHED_2027_B,
      reform: "2025.1.1 개편 · 4과목 80문항·120분",
      reformTag: "2025 개편",
      method: "객관식 4지 택일 · 4과목 80문항 · 120분 (2025.1.1~)",
      basis: "2025.1.1~2029.12.31 출제기준 · 4과목(수질오염개론 / 상하수도계획 / 수질오염방지기술 / 수질오염 공정시험기준). 수록 기출은 2024년까지의 5과목 구성",
      roundSub: "5과목 100문항 (2024년까지 기출)",
      mockDesc: "2024년까지 기출 구성(5과목 100문항·150분)과 2025년 개편 구성(4과목 80문항·120분) 중 골라 풉니다.",
      silgiWork: false,
      silgiLead: "활성슬러지·생물처리, 침전·응집·여과, 상하수도계획, 공정시험, 슬러지·고도처리 5개 영역 60문항을 영역별·랜덤으로 풀 수 있습니다.",
      memoDesc: "BOD·SRT·반송비 공식과 방류수 기준을 시험 직전에 훑습니다.",
      notice: "<b>2025년 1월 1일 시행분부터 수질환경기사 필기는 4과목 80문항·120분</b>입니다(2024년까지는 5과목 100문항·150분). 수질환경관계법규가 독립 과목에서 빠져 <b>1과목 「수질오염개론」</b> 안의 법령 항목으로 들어갔고, 상하수도계획·수질오염방지기술·수질오염공정시험기준은 그대로입니다. 아래 기출 회차는 2024년까지 시행분의 5과목 구성이라 과목 표기가 기출 당시 기준이며, <b>실전 랜덤 모의고사에서 2025 개편 4과목 구성(80문항·120분)</b>을 따로 풀 수 있습니다. 실기는 <b>수질오염방지 실무</b> 필답형(3시간·100점)으로 치르고 60점 이상이 합격입니다. 방류수 수질기준·배출허용기준은 출제 당시 조문이므로 응시 전 물환경보전법 시행규칙의 현행 별표를 확인하세요. 800문항 모두 해설을 수록했습니다."
    },
    pw: {
      id: "pw", name: "폐기물처리기사", en: "Engineer Waste Treatment", mark: "廢",
      rounds: ROUNDS.pw, total: 100, minutes: 150,
      subjects: SUBJ_PW, allSubjects: SUBJ_PW, subjectWord: "과목",
      pass: { score: 60, each: 40 },
      passNote: "평균 60점 이상 + 과목별 40점 이상",
      perNote: "과목별 40점 미만이면 불합격",
      schedule: SCHED_2027_B,
      reform: "2026.1.1 개편 · 4과목 80문항·120분",
      reformTag: "2026 개편",
      method: "객관식 4지 택일 · 4과목 80문항 · 120분 (2026.1.1~)",
      basis: "2026.1.1~2030.12.31 출제기준 · 4과목(폐기물 개론 / 폐기물 재활용 및 자원화 기술 / 폐기물 처분 기술 / 폐기물공정 시험기준). 수록 기출은 2025년까지의 5과목 구성",
      roundSub: "5과목 100문항 (2025년까지 기출)",
      mockDesc: "2025년까지 기출 구성(5과목 100문항·150분)과 2026년 개편 구성(4과목 80문항·120분) 중 골라 풉니다.",
      silgiWork: false,
      silgiLead: "발생량·성상, 수거·운반, 중간처리, 소각·열회수, 매립·공정시험 5개 영역 60문항을 영역별·랜덤으로 풀 수 있습니다.",
      memoDesc: "삼성분·발열량·연소계산과 매립·소각 기준을 시험 직전에 훑습니다.",
      notice: "<b>2026년 1월 1일 시행분부터 폐기물처리기사 필기는 4과목 80문항·120분</b>입니다(2025년까지는 5과목 100문항·150분). 폐기물관계법규가 독립 과목에서 빠져 <b>1과목 「폐기물 개론」</b>의 폐기물관련법 항목으로 들어가고, 폐기물처리기술은 <b>재활용 및 자원화 기술</b>, 폐기물소각 및 열회수는 <b>처분 기술</b>로 이름과 범위가 정리됐습니다. 아래 기출 회차는 2025년까지 시행분의 5과목 구성이라 과목 표기가 기출 당시 기준이며, <b>실전 랜덤 모의고사에서 2026 개편 4과목 구성(80문항·120분)</b>을 따로 풀 수 있습니다. 실기는 <b>폐기물처리 실무</b> 필답형(3시간·100점)으로 치르고 60점 이상이 합격입니다. 법령·기준 수치는 출제 당시 조문이므로 응시 전 폐기물관리법 시행규칙의 현행 별표를 확인하세요. 800문항 모두 해설을 수록했습니다."
    }
  };
  /* 종목 노출 순서 — 상단 종목 탭과 홈 종목 카드가 같은 순서를 쓴다 */
  var CERT_ORDER = ["jy", "ng", "gj", "hg", "sa", "gs", "ry", "wi", "da", "su", "pw"];

  CERT.jy.mocks = ["60문항"];
  CERT.ng.mocks = ["60문항"];
  CERT.gj.mocks = ["60문항"];
  CERT.ry.mocks = ["5과목 100문항", "4과목 80문항"];
  CERT.hg.mocks = ["80문항"];
  CERT.sa.mocks = ["120문항", "100문항"];
  CERT.gs.mocks = ["100문항", "80문항"];
  CERT.wi.mocks = ["100문항"];
  CERT.da.mocks = ["100문항", "80문항"];
  CERT.su.mocks = ["100문항", "80문항"];
  CERT.pw.mocks = ["100문항", "80문항"];

  Object.keys(CERT).forEach(function (k) {
    var c = CERT[k];
    c.bank = [];
    c.rounds.forEach(function (r) {
      if (!r.sub) {
        if (k === "jy") r.sub = "단일 과목";
        else if (k === "ng") r.sub = "3과목 60문항";
        else if (k === "gj") r.sub = r.src === "최근 회차 복원" ? "복원 문항" : "3과목 60문항";
        else if (k === "hg") r.sub = "4과목 80문항";
        else if (k === "sa") r.sub = "6과목 120문항";
        else if (k === "gs") r.sub = "5과목 100문항";
        else if (k === "wi" || k === "da" || k === "su" || k === "pw") r.sub = "5과목 100문항";
        else r.sub = (r.src && r.src.indexOf("구") >= 0) ? "구 4과목" : "5과목";
      }
      r.qs.forEach(function (q) {
        q.rid = r.id; q.qid = r.id + "-" + q.n; q.roundLabel = r.label; q.roundShort = r.short;
        c.bank.push(q);
      });
    });
  });

  /* ---------------------------------------------------------------- 상태 */
  /* ---------------------------------------------------------------- 실기 데이터 */
  var SILGI = {
    jy: (window.CC_SILGI_JY || []).slice(),
    ng: (window.CC_SILGI_NG || []).slice(),
    gj: (window.CC_SILGI_GJ || []).slice(),
    ry: (window.CC_SILGI_RY || []).slice(),
    hg: (window.CC_SILGI_HG || []).slice(),
    sa: (window.CC_SILGI_SA || []).slice(),
    gs: (window.CC_SILGI_GS || []).slice(),
    wi: (window.CC_SILGI_WI || []).slice(),
    da: (window.CC_SILGI_DA || []).slice(),
    su: (window.CC_SILGI_SU || []).slice(),
    pw: (window.CC_SILGI_PW || []).slice()
  };
  var SILGI_CATS = {
    jy: ["반응식", "계산", "법령·시설", "소화설비", "성질·품명", "작업형"],
    ng: ["반응식", "계산", "법령·시설", "소화설비", "성질·품명"],
    gj: ["반응식", "계산", "법령·시설", "소화설비", "성질·품명", "작업형"],
    ry: ["적정·조제", "계산·통계", "분광·구조", "기기분석", "크로마토그래피", "작업형"],
    hg: ["물질·에너지수지", "열·유체", "분리공정", "반응기", "계측·제어", "안전·작업형"],
    sa: ["안전관리·법규", "인간공학·위험성평가", "기계안전", "전기안전", "화학설비안전", "건설안전", "작업형"],
    gs: ["가스설비", "연소·폭발", "가스안전관리", "계측·제어", "작업형"],
    wi: ["환기·설비", "측정·분석", "평가·통계", "작업환경관리", "독성·건강관리"],
    da: ["연소계산", "집진·방지기술", "확산·연돌", "공정시험", "법규·관리"],
    su: ["활성슬러지·생물처리", "침전·응집·여과", "상하수도계획", "공정시험", "슬러지·고도처리"],
    pw: ["발생량·성상", "수거·운반", "중간처리", "소각·열회수", "매립·공정시험"]
  };
  var SILGI_ICON = {
    "반응식": "≡", "계산": "∑", "법령·시설": "§", "소화설비": "◈", "성질·품명": "◆",
    "적정·조제": "⚗", "계산·통계": "∑", "분광·구조": "▤", "기기분석": "⚙",
    "크로마토그래피": "⊟", "작업형": "⌬",
    "물질·에너지수지": "⚖", "열·유체": "♨", "분리공정": "⇅", "반응기": "⚗",
    "계측·제어": "◉", "안전·작업형": "⌬",
    "안전관리·법규": "§", "인간공학·위험성평가": "☰", "기계안전": "⚙",
    "전기안전": "⚡", "화학설비안전": "◈", "건설안전": "⌂",
    "가스설비": "◍", "연소·폭발": "♨", "가스안전관리": "§", "계측·제어": "◉",
    "환기·설비": "⌬", "측정·분석": "⚗", "평가·통계": "∑", "작업환경관리": "◈",
    "독성·건강관리": "☣", "연소계산": "♨", "집진·방지기술": "⊟", "확산·연돌": "⌁",
    "공정시험": "⌕", "법규·관리": "§", "활성슬러지·생물처리": "⚗", "침전·응집·여과": "⇅",
    "상하수도계획": "⌂", "슬러지·고도처리": "◍", "발생량·성상": "▤", "수거·운반": "⇄",
    "중간처리": "⚙", "소각·열회수": "♨", "매립·공정시험": "⌕"
  };
  var SILGI_DESC = {
    "반응식": "제1~6류 대표 물질의 연소·분해·물 반응식을 완성합니다.",
    "계산": "지정수량 배수, 방유제, 탱크 내용적, 소요단위, 소화약제량을 계산합니다.",
    "법령·시설": "안전거리·보유공지·통기관·저장소 기준 숫자를 확인합니다.",
    "소화설비": "적응성, 분말·포 소화약제, 화재 급수 표시를 정리합니다.",
    "성질·품명": "위험등급·품명·인화점·비중으로 물질을 식별합니다.",
    "작업형": "작업 전 안전조치와 현장 실무 절차를 점검합니다.",
    "적정·조제": "산·염기 적정, EDTA·산화환원 적정, 표준용액 조제를 계산합니다.",
    "계산·통계": "농도 환산, 신뢰구간, 검량선, 유효숫자를 다룹니다.",
    "분광·구조": "UV-Vis·AAS·IR·NMR 스펙트럼으로 구조와 농도를 해석합니다.",
    "기기분석": "원자화·광원·검출기·열분석 등 기기의 원리와 구성을 확인합니다.",
    "크로마토그래피": "GC·HPLC의 컬럼·검출기·분리 파라미터를 정리합니다.",
    "물질·에너지수지": "증류탑 D/B, 건조·증발량, 열량을 수지로 계산합니다.",
    "열·유체": "LMTD, 전열면적, 레이놀즈수, 마찰손실, 펌프 동력을 계산합니다.",
    "분리공정": "Fenske 최소단수, 환류비, 흡수 액가스비를 계산합니다.",
    "반응기": "CSTR·PFR 부피, 전화율, 체류시간, 촉매 유효인자를 다룹니다.",
    "계측·제어": "1·2차계 응답, 오버슈트, PID, 제어밸브, P&ID 표기를 확인합니다.",
    "안전·작업형": "PSM·HAZOP, 펌프 기동, 정비 작업의 안전 절차를 점검합니다.",
    "안전관리·법규": "재해조치·교육·위원회 등 산업안전보건법 조문을 확인합니다.",
    "인간공학·위험성평가": "위험성평가 4단계, 근골격계, 작업장 설계 원칙을 정리합니다.",
    "기계안전": "프레스·크레인·연삭기·로봇의 방호장치를 설비별로 확인합니다.",
    "전기안전": "감전 요인, 접지·누전차단기, 정전기, 방폭구조를 정리합니다.",
    "화학설비안전": "연소·폭발, MSDS, PSM, 안전밸브와 소화 원리를 확인합니다.",
    "건설안전": "추락·붕괴·낙하 방지와 비계·흙막이 기준을 점검합니다.",
    "가스설비": "정압기, 안전밸브, 저장탱크, 압축기 구조를 확인합니다.",
    "연소·폭발": "이론공기량, 폭발범위, 최소산소농도, 폭연·폭굉을 다룹니다.",
    "가스안전관리": "용기 취급, 누출검사, 과충전 방지, 초동조치를 점검합니다.",
    "환기·설비": "국소배기·전체환기 풍량, 덕트 압력손실, 후드 필요유량을 계산합니다.",
    "측정·분석": "시료채취, 검량선, 탈착효율, 정도관리 절차를 정리합니다.",
    "평가·통계": "노출농도 평가, 기하평균·기하표준편차, 신뢰구간을 계산합니다.",
    "작업환경관리": "대체·격리·환기·보호구 순서와 작업관리 기준을 확인합니다.",
    "독성·건강관리": "물질별 표적장기, 대사·배설, 생물학적 노출지표를 정리합니다.",
    "연소계산": "이론산소량·공기량, 연소가스량, 공기비, 발열량을 계산합니다.",
    "집진·방지기술": "집진장치 효율·압력손실·처리가스량과 가스 처리법을 계산합니다.",
    "확산·연돌": "가우시안 확산, 유효연돌고, 지표농도를 계산합니다.",
    "공정시험": "배출가스 채취·분석법, 수분량·유량 측정 절차를 확인합니다.",
    "법규·관리": "배출허용기준, 자가측정, 부과금, 설치허가 요건을 정리합니다.",
    "활성슬러지·생물처리": "F/M비, SRT, 반송비, 산소요구량, 슬러지 발생량을 계산합니다.",
    "침전·응집·여과": "표면부하율, 체류시간, 응집제 주입량, 여과속도를 계산합니다.",
    "상하수도계획": "계획오수량, 관거 유속·경사, 정수·하수 처리 계획을 정리합니다.",
    "슬러지·고도처리": "농축·탈수 부피, 질소·인 제거, 소독 기준을 계산합니다.",
    "발생량·성상": "발생량 예측, 삼성분, 발열량, 함수율을 계산합니다.",
    "수거·운반": "수거노선, 적환장, 차량 대수·운행 횟수를 계산합니다.",
    "중간처리": "파쇄·선별·압축·건조·고형화의 효율과 물질수지를 다룹니다.",
    "소각·열회수": "연소 계산, 소각로 용량, 배기가스량, 폐열회수량을 계산합니다.",
    "매립·공정시험": "매립지 용량·침출수 발생량, 용출시험, 함수율 시험을 확인합니다."
  };

  var LS_CERT = "cc.cert.v1";
  var LS_WRONG = "cc.wrong.v1";
  var LS_HIST = "cc.hist.v1";
  var LS_SILGI = "cc.silgi.v1";

  var S = {
    cert: "jy",
    view: "home",
    exam: null,
    result: null,
    practice: null,
    silgi: null,
    silgiResult: null,
    memo: { jy: 0, ry: 0 },
    tick: null
  };
  var $main = document.getElementById("main");
  var $timer = document.getElementById("timer");

  /* ---------------------------------------------------------------- 유틸 */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }
  /* 화학식 아래첨자 — 원문은 ASCII(H2O)로 두고 화면에서만 아래첨자로 그린다 */
  var CHEMS = ["(NH4)2SO4", "C6H12O6", "C12H22O11", "CH3COOH", "Na2S2O3", "K2Cr2O7", "Ca(OH)2", "Mg(OH)2", "NaHCO3", "Na2CO3", "H2SO4", "H3PO4", "HNO3", "NH4NO3", "C6H5OH", "KMnO4", "C2H5OH", "CH3OH", "Na2SO4", "CaCO3", "CaSO4", "Al2O3", "Fe2O3", "Fe3O4", "PbO2", "K2CO3", "NaNO3", "KNO3", "CaCl2", "MgCl2", "NH4Cl", "H2O2", "SiO2", "CaO", "CH4", "C3H8", "C4H10", "C2H4", "C2H2", "C6H6", "H2S", "SO2", "SO3", "NO2", "N2O", "NO3", "NH3", "CO2", "H2O", "Cl2", "Br2", "F2", "O3", "O2", "N2", "H2", "I2", "P4", "NaCl", "KCl"];
  var CHEM_MAP = (function () {
    var m = {};
    CHEMS.forEach(function (f) {
      m[f] = f.charAt(0) + f.slice(1).replace(/[0-9]+/g, function (d) { return "<sub>" + d + "</sub>"; });
    });
    m["Ts"] = "T<sub>s</sub>";
    return m;
  })();
  var CHEM_RE = new RegExp("(?<![A-Za-z])(" + CHEMS.join("|").replace(/[()]/g, "\\$&") + "|Ts)(?![A-Za-z0-9])", "g");

  function fmt(s) {
    var imgs = [];
    var out = esc(s).replace(/\[\[IMG:([^\]]+)\]\]/g, function (_, p) {
      imgs.push(p);
      return "\u0001IMG" + (imgs.length - 1) + "\u0001";
    });
    /* 10^-3 · m/s^2 · tan^-1 같은 표기를 위첨자로 */
    out = out.replace(/\^(-?\d+(?:\.\d+)?|[+\-])/g, function (_, p) { return "<sup>" + p + "</sup>"; });
    /* m3 · cm2 · Nm3 같은 단위 지수를 위첨자로 */
    out = out.replace(/(^|[^A-Za-z])(km|cm|mm|nm|Nm|m)([23])(?![0-9A-Za-z])/g, function (_, pre, u, d) {
      return pre + u + (d === "2" ? "²" : "³");
    });
    /* 화학식 아래첨자 (H2O → H₂O) */
    out = out.replace(CHEM_RE, function (t) { return CHEM_MAP[t] || t; });
    /* 이미지: 원본 크기를 미리 잡고 스켈레톤을 깔아 로딩 중 밀림을 막는다 */
    out = out.replace(/\u0001IMG(\d+)\u0001/g, function (_, i) {
      var p = imgs[Number(i)] || "";
      var sz = (window.CC_IMG_SIZE || {})[p];
      if (!sz) return '<img src="' + esc(p) + '" alt="문항 도표" loading="lazy" decoding="async">';
      var dim = ' width="' + sz[0] + '" height="' + sz[1] + '"';
      var box = ' style="max-width:' + sz[0] + "px;aspect-ratio:" + sz[0] + "/" + sz[1] + '"';
      return '<span class="img-frame"' + box + '><img src="' + esc(p) + '" alt="문항 도표" loading="lazy" decoding="async"' + dim + "></span>";
    });
    return out;
  }
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function nl2br(s) {
    return esc(s).replace(/\n/g, "<br>");
  }
  function hms(sec) {
    sec = Math.max(0, Math.round(sec));
    var m = Math.floor(sec / 60), s = sec % 60;
    return pad(m) + ":" + pad(s);
  }
  function pct(a, b) { return b ? Math.round((a / b) * 1000) / 10 : 0; }
  function nowISO() { return new Date().toISOString(); }
  function dayLabel(iso) {
    var d = new Date(iso), t = new Date();
    return d.getFullYear() + "." + pad(d.getMonth() + 1) + "." + pad(d.getDate()) + " " +
      pad(d.getHours()) + ":" + pad(d.getMinutes());
  }
  function shuffle(a) {
    var r = a.slice();
    for (var i = r.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = r[i]; r[i] = r[j]; r[j] = t;
    }
    return r;
  }
  function store(key, val) {
    try {
      if (val === undefined) {
        var raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : null;
      }
      localStorage.setItem(key, JSON.stringify(val));
    } catch (e) { /* localStorage 사용 불가 시 무시 */ }
    return null;
  }
  function toast(msg) {
    var wrap = document.getElementById("toastWrap");
    var el = document.createElement("div");
    el.className = "toast";
    el.textContent = msg;
    wrap.appendChild(el);
    setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 2400);
  }
  function modal(opts) {
    var root = document.getElementById("modalRoot");
    root.innerHTML =
      '<div class="modal-backdrop" data-act="modal-close">' +
        '<div class="modal" role="dialog" aria-modal="true">' +
          "<h3>" + esc(opts.title) + "</h3>" +
          "<p>" + esc(opts.body) + "</p>" +
          '<div class="modal-actions">' +
            '<button class="btn btn-outline" type="button" data-act="modal-close">' + esc(opts.cancel || "취소") + "</button>" +
            '<button class="btn ' + (opts.danger ? "btn-danger" : "btn-primary") + '" type="button" data-act="modal-ok">' + esc(opts.ok || "확인") + "</button>" +
          "</div>" +
        "</div>" +
      "</div>";
    var ok = $('[data-act="modal-ok"]', root);
    ok.addEventListener("click", function () { closeModal(); if (opts.onOk) opts.onOk(); });
    $(".modal-backdrop", root).addEventListener("click", function (e) {
      if (e.target === e.currentTarget) closeModal();
    });
  }
  function closeModal() { document.getElementById("modalRoot").innerHTML = ""; }

  /* ---------------------------------------------------------------- 저장소 */
  function wrongAll() { return store(LS_WRONG) || {}; }
  function wrongOf(cert) { var w = wrongAll(); return w[cert] || {}; }
  function wrongCount(cert) { return Object.keys(wrongOf(cert)).length; }
  function addWrong(cert, qid) {
    var w = wrongAll();
    w[cert] = w[cert] || {};
    var cur = w[cert][qid] || { c: 0 };
    w[cert][qid] = { c: cur.c + 1, t: nowISO() };
    store(LS_WRONG, w);
  }
  function delWrong(cert, qid) {
    var w = wrongAll();
    if (w[cert]) { delete w[cert][qid]; store(LS_WRONG, w); }
  }
  function clearWrong(cert) {
    var w = wrongAll(); w[cert] = {}; store(LS_WRONG, w);
  }
  function histAll() { return store(LS_HIST) || []; }
  function addHist(rec) {
    var h = histAll(); h.unshift(rec); h = h.slice(0, 30); store(LS_HIST, h);
  }
  function histOf(cert) { return histAll().filter(function (r) { return r.cert === cert; }); }
  function bestOf(cert) {
    var h = histOf(cert);
    if (!h.length) return null;
    return h.reduce(function (a, b) { return b.score > a.score ? b : a; }, h[0]);
  }
  function findQ(cert, qid) {
    var bank = CERT[cert].bank;
    for (var i = 0; i < bank.length; i++) if (bank[i].qid === qid) return bank[i];
    return null;
  }

  /* ---------------------------------------------------------------- 라우팅 */
  function setCert(id) {
    if (!CERT[id]) return;
    if (S.exam && !S.exam.done) { toast("시험 중에는 종목을 바꿀 수 없습니다."); return; }
    S.cert = id;
    S.view = "home";
    S.exam = null; S.result = null; S.practice = null; S.silgi = null; S.silgiResult = null;
    stopTimer(); $timer.classList.add("hidden");
    store(LS_CERT, id);
    render();
  }
  function go(view) {
    if (S.exam && !S.exam.done && view !== "exam") {
      modal({
        title: "시험을 그만둘까요?",
        body: "지금 나가면 이번 응시 기록은 저장되지 않습니다.",
        ok: "나가기", cancel: "계속 풀기", danger: true,
        onOk: function () { S.exam = null; stopTimer(); $timer.classList.add("hidden"); document.body.classList.remove("exam-mode"); S.view = view; render(); }
      });
      return;
    }
    if (view !== "practice") { S.practice = null; }
    S.view = view;
    if (view !== "exam" && view !== "practice") {
      S.exam = null; stopTimer(); $timer.classList.add("hidden"); document.body.classList.remove("exam-mode");
    }
    render();
  }

  /* 상단 종목 탭 — 넘칠 때 좌우 화살표·페이드로 스크롤 가능함을 알린다 */
  function tabBar() { return document.getElementById("trackTabs"); }
  function tabsScroll(dir) {
    var el = tabBar(); if (!el) return;
    var step = Math.max(150, Math.round(el.clientWidth * 0.7));
    if (el.scrollBy) el.scrollBy({ left: dir * step, behavior: "smooth" });
    else el.scrollLeft += dir * step;
  }
  function updateTabNav() {
    var el = tabBar(); if (!el || !el.parentNode) return;
    var nav = el.parentNode;
    var max = el.scrollWidth - el.clientWidth;
    nav.classList.toggle("overflowing", max > 2);
    nav.classList.toggle("can-left", el.scrollLeft > 2);
    nav.classList.toggle("can-right", max - el.scrollLeft > 2);
  }

  function render() {
    var c = CERT[S.cert];
    $$("[data-cert]").forEach(function (b) {
      b.classList.toggle("on", b.getAttribute("data-cert") === S.cert);
    });
    /* 종목이 많아 탭 줄이 넘칠 때 선택한 종목이 보이도록 */
    var onTab = document.querySelector(".track-tabs button.on");
    if (onTab && onTab.scrollIntoView) {
      try { onTab.scrollIntoView({ inline: "center", block: "nearest", behavior: "auto" }); } catch (e) {}
    }
    updateTabNav();
    window.scrollTo({ top: 0, behavior: "auto" });
    document.body.classList.toggle("track-silgi", S.view === "silgi" || S.view === "s-exam" || S.view === "s-result" || S.view === "s-notes");
    if (S.view === "home") renderHome(c);
    else if (S.view === "silgi") renderSilgi(c);
    else if (S.view === "s-exam") renderSilgiExam();
    else if (S.view === "s-result") renderSilgiResult();
    else if (S.view === "s-notes") renderSilgiNotes(c);
    else if (S.view === "rounds") renderRounds(c);
    else if (S.view === "mock") renderMock(c);
    else if (S.view === "exam") renderExam();
    else if (S.view === "result") renderResult();
    else if (S.view === "practice") renderPractice();
    else if (S.view === "wrong") renderWrong(c);
    else if (S.view === "memo") renderMemo(c);
  }

  function navTabs(active) {
    var c = CERT[S.cert];
    var wc = wrongCount(S.cert);
    var items = [
      ["home", "홈"], ["rounds", "기출 회차"], ["mock", "실전 모의고사"],
      ["practice", "연습"], ["silgi", "실기"], ["wrong", "오답노트" + (wc ? " " + wc : "")], ["memo", "암기표"]
    ];
    return '<div class="tabs" role="tablist">' + items.map(function (it) {
      return '<button type="button" class="tab' + (active === it[0] ? " on" : "") + '" data-act="nav" data-view="' + it[0] + '">' + it[1] + "</button>";
    }).join("") + "</div>";
  }

  /* ---------------------------------------------------------------- 홈 */
  function dday(dateStr) {
    var t = new Date(); t.setHours(0, 0, 0, 0);
    var d = new Date(dateStr + "T00:00:00+09:00");
    return Math.round((d - t) / 86400000);
  }
  function renderHome(c) {
    var d = dday(c.schedule.from);
    var best = bestOf(c.id);
    var wc = wrongCount(c.id);
    var roundsN = c.rounds.length, qN = c.bank.length;
    var totalQ = 0, totalS = 0, certs = CERT_ORDER.filter(function (k) { return !!CERT[k]; });
    certs.forEach(function (k) { totalQ += CERT[k].bank.length; totalS += (SILGI[k] || []).length; });

    var html = "";
    html += '<section class="hero">' +
      '<div class="hero-top"><span class="pill"><span class="dot"></span>2027년 1회 대비 · 필기 CBT</span>' +
      '<span class="pill">' + certs.length + '종목 필기 ' + totalQ.toLocaleString() + '문항 · 실기 ' + totalS.toLocaleString() + '문항</span></div>' +
      "<h1>" + c.name + " 필기,<br><em>실제 기출로 OMR까지</em> 한 번에</h1>" +
      '<p class="lead">' + c.rounds.length + "회차 " + qN.toLocaleString() + "문항의 공개 기출을 실제 시험과 같은 OMR 답안지로 풉니다. " +
      "제출하면 즉시 채점되고 " + (c.subjectWord === "구간" ? "구간별" : "과목별") + " 정답률·문항별 해설·오답노트까지 이어집니다.</p>" +
      '<div class="hero-stats">' +
        '<div class="hero-stat"><b>' + roundsN + "</b><span>수록 회차</span></div>" +
        '<div class="hero-stat"><b>' + qN.toLocaleString() + "</b><span>수록 문항</span></div>" +
        '<div class="hero-stat"><b>' + c.total + "</b><span>" + (c.reform ? "기출 회차 문항" : "실전 문항 수") + "</span></div>" +
        '<div class="hero-stat"><b>' + (d > 0 ? "D-" + d : d === 0 ? "D-DAY" : "접수 종료") + "</b><span>" + c.schedule.label + "</span></div>" +
      "</div></section>";

    /* 케미테크 노트 링크 (홈 상단, 슬림) */
    html += siteLinks();

    /* 종목 전환 */
    html += '<div class="cert-switch">' +
      certs.map(function (k) { return certPick(CERT[k]); }).join("") +
      "</div>";

    /* 일정 (2027년 1회) */
    html += '<div class="sched">' +
      '<div class="sched-item"><span>위험물기능사 · 기능장 · 2027년 1회 원서접수</span><b>2027. 1. 5(화) ~ 1. 8(금)</b>' +
        "<em class=\"" + (dday("2027-01-05") <= 30 ? "hot" : "") + "\">" + ddText("2027-01-05") + "</em></div>" +
      '<div class="sched-item"><span>위험물산업기사 · 화공 · 산업안전 · 가스 · 화학분석 · 산업위생 · 대기 · 수질 · 폐기물처리기사</span><b>2027. 1. 18(월) ~ 1. 21(목)</b>' +
        "<em class=\"" + (dday("2027-01-18") <= 30 ? "hot" : "") + "\">" + ddText("2027-01-18") + "</em></div>" +
      "</div>";

    /* 메뉴 */
    html += '<div class="section-head"><div><h2>' + c.name + " 학습 메뉴</h2>" +
      "<p>" + c.method + " · " + c.passNote + "</p></div></div>";
    html += '<div class="menu-grid">' +
      menuCard("rounds", "📚", "기출 회차 모의고사", roundsN + "개 회차를 기출 당시 시험 시간(" + roundMinuteRange(c) + ")으로 풉니다.", roundsN + "회차") +
      menuCard("mock", "🎯", "실전 랜덤 모의고사", c.mockDesc, c.mocks.length > 1 ? "2가지 구성" : c.total + "문항") +
      menuCard("practice", "✏️", "연습 모드", "회차·" + c.subjectWord + "·오답 범위를 골라 한 문항씩 정답과 해설을 바로 확인합니다.", "즉시 해설") +
      menuCard("silgi", "✍️", "실기 (" + (c.silgiWork ? "필답형·작업형" : "필답형") + ")",
        "실기 " + (SILGI[c.id] || []).length + "문항. 직접 답안을 쓰고 모범답안·채점 키워드로 자가채점합니다.", "자가채점") +
      menuCard("wrong", "🔁", "오답노트", wc ? "저장된 오답 " + wc + "문항을 반복해서 풀어 봅니다." : "틀린 문항이 자동으로 쌓입니다. 시험을 한 번 풀어 보세요.", wc ? wc + "문항" : "비어 있음") +
      menuCard("memo", "📌", "핵심 암기표", c.memoDesc, "시험 직전") +
      "</div>";

    /* 최근 회차 */
    html += '<div class="section-head"><div><h2>최근 기출 회차</h2><p>카드를 누르면 바로 시험이 시작됩니다.</p></div>' +
      '<button class="btn btn-outline btn-sm" type="button" data-act="nav" data-view="rounds">전체 회차 보기 →</button></div>';
    html += '<div class="round-strip">' + c.rounds.slice(0, 8).map(function (r) {
      return '<button type="button" class="round-chip" data-act="start-round" data-round="' + r.id + '">' +
        "<b>" + esc(r.short ? r.short : r.label.replace("년 ", ".").replace("제", "").replace("회", "")) + "</b>" +
        "<span>" + r.qs.length + "문항</span></button>";
    }).join("") + "</div>";

    /* 내 기록 */
    if (best || wc) {
      html += '<div class="stat-grid">' +
        tile(histOf(c.id).length + "회", "응시 기록") +
        tile(best ? best.score + "점" : "-", "최고 점수") +
        tile(wc + "문항", "오답노트") +
        tile(best ? (best.pass ? "합격" : "불합격") : "-", "최고 기록 판정") +
        "</div>";
    }

    /* 안내 */
    html += noticeBox(c);

    /* 제휴 추천 */
    html += affiliateBlock(c);

    $main.innerHTML = html;
  }
  function certPick(c) {
    return '<button type="button" class="cert-pick ' + c.id + (S.cert === c.id ? " on" : "") + '" data-act="cert" data-cert="' + c.id + '">' +
      '<span class="ci">' + c.mark + "</span>" +
      '<span class="ct"><b>' + c.name + (c.reform ? '<i class="rf">' + (c.reformTag || "2027 개편") + '</i>' : "") + "</b><span>" + c.method + "</span></span>" +
      '<span class="cnt">' + c.rounds.length + "회차 · " + c.bank.length.toLocaleString() + "문항</span></button>";
  }
  function ddText(dateStr) {
    var d = dday(dateStr);
    if (d > 0) return "접수 시작까지 " + d + "일";
    if (d === 0) return "오늘 접수 시작";
    return "접수 기간이 지났습니다 · 큐넷 공고 확인";
  }
  function menuCard(view, icon, title, desc, badge) {
    return '<button type="button" class="menu-card" data-act="nav" data-view="' + view + '">' +
      '<span class="badge-count">' + badge + "</span>" +
      '<span class="icon">' + icon + "</span>" +
      '<span class="card-title">' + title + "</span>" +
      '<span class="card-desc">' + desc + "</span>" +
      '<span class="go">시작하기 →</span></button>';
  }
  function tile(v, l) { return '<div class="stat-tile"><b>' + v + "</b><span>" + l + "</span></div>"; }

  /* ---------------------------------------------------------------- 케미테크 노트 링크 */
  var NOTE_BLOG = "https://blog.naver.com/chemtechnote";
  var NOTE_YT = "https://www.youtube.com/@chemtechnote";
  function siteLinks(tone) {
    return '<div class="site-link-row' + (tone ? " " + tone : "") + '">' +
      '<span class="sl-label">케미테크 노트</span>' +
      '<a class="sl" href="' + NOTE_BLOG + '" target="_blank" rel="noopener">블로그 <i>↗</i></a>' +
      '<a class="sl" href="' + NOTE_YT + '" target="_blank" rel="noopener">유튜브 <i>↗</i></a>' +
      "</div>";
  }

  /* ---------------------------------------------------------------- 제휴 추천 */
  var PARTNER_ID = "AF5031829";
  var AFF_DISCLOSURE = "이 페이지의 링크로 구매해도 구매 가격에는 변동이 없으며, 판매자로부터 일정 수수료를 제공받습니다.";
  var AFF = {
    jy: [{ t: "2027 에듀윌 위험물기능사 필기 2주끝장", s: "이론+기출 압축 정리", u: "https://link.coupang.com/a/i4GpUN8mfk", p: "에듀윌" }],
    ng: [{ t: "2027 에듀윌 위험물산업기사 필기 2주끝장", s: "무료특강 포함", u: "https://link.coupang.com/a/i4GrAWvPy0", p: "에듀윌" }],
    gj: [{ t: "2026 시대에듀 위험물기능장 필기 한권으로 끝내기", s: "필기 단기 완성", u: "https://link.coupang.com/a/i4GsTXoYhg", p: "시대에듀" }],
    ry: [{ t: "한번에 합격하는 화학분석기사 필기", s: "이론+기출 한 권", u: "https://link.coupang.com/a/i4GxKavbMW", p: "성안당" }],
    hg: [{ t: "2027 정나나의 화공기사 필기 세트", s: "CBT 모의고사 5회분 제공", u: "https://link.coupang.com/a/i4GubJn8M0", p: "예문사" }],
    sa: [{ t: "2027 에듀윌 산업안전기사 필기 한권끝장", s: "이론편+기출문제편 세트", u: "https://link.coupang.com/a/i4GvpBgeey", p: "에듀윌" }],
    gs: [{ t: "2027 가스기사 필기 총정리", s: "이론+과년도", u: "https://link.coupang.com/a/i4GwDvZC1I", p: "일진사" }],
    wi: [{ t: "산업위생관리기사 필기 수험서·기출문제집", s: "쿠팡에서 최신판 검색", u: "https://www.coupang.com/np/search?q=" + encodeURIComponent("산업위생관리기사 필기") + "&lptag=AF5031829", p: "쿠팡" }],
    da: [{ t: "대기환경기사 필기 수험서·기출문제집", s: "쿠팡에서 최신판 검색", u: "https://www.coupang.com/np/search?q=" + encodeURIComponent("대기환경기사 필기") + "&lptag=AF5031829", p: "쿠팡" }],
    su: [{ t: "수질환경기사 필기 수험서·기출문제집", s: "쿠팡에서 최신판 검색", u: "https://www.coupang.com/np/search?q=" + encodeURIComponent("수질환경기사 필기") + "&lptag=AF5031829", p: "쿠팡" }],
    pw: [{ t: "폐기물처리기사 필기 수험서·기출문제집", s: "쿠팡에서 최신판 검색", u: "https://www.coupang.com/np/search?q=" + encodeURIComponent("폐기물처리기사 필기") + "&lptag=AF5031829", p: "쿠팡" }]
  };
  var AFF_CALC = { t: "카시오 공학용 계산기 FX-570ES PLUS 2nd", s: "시험장 반입 가능 기종", u: "https://link.coupang.com/a/i4Gy7v3Zmu", p: "카시오" };

  function affiliateBlock(c) {
    var own = AFF[c.id] || [];
    var items = own.concat([AFF_CALC]);
    var html = '<section class="aff">' +
      '<div class="section-head"><div><h2>합격 대비 추천 수험서 · 공학용 계산기</h2>' +
      '<p>' + esc(c.name) + ' 수험서와 시험장에서 쓸 수 있는 계산기를 골랐습니다. 구매는 쿠팡에서 이루어집니다.</p></div></div>' +
      '<p class="aff-disc">' + AFF_DISCLOSURE + '</p>' +
      '<div class="aff-grid">' + items.map(function (it) {
        return '<a class="aff-card" href="' + it.u + '" target="_blank" rel="noopener noreferrer sponsored">' +
          '<span class="aff-cat">' + esc(it.p) + '</span>' +
          '<span class="aff-title">' + esc(it.t) + '</span>' +
          '<span class="aff-sub">' + esc(it.s) + '</span>' +
          '<span class="aff-go">쿠팡에서 보기 →</span></a>';
      }).join("") + "</div>" +
      '<p class="aff-note">가격·재고는 쿠팡 판매 페이지 기준이며, 링크를 누르면 쿠팡으로 이동합니다. 본 학습 콘텐츠와 수험서의 내용은 별개입니다.</p>' +
      "</section>";
    return html;
  }

  var AFF_DISCLOSURE_BAR = "이 페이지의 링크로 구매해도 구매 가격에는 변동이 없으며, 판매자로부터 일정 수수료를 제공받습니다.";

  /* 채점 결과·오답노트 상단에 붙는 슬림 추천 바 (풀이 중에는 노출하지 않음) */
  function affiliateBar(c) {
    var own = AFF[c.id] || [];
    var items = own.concat([AFF_CALC]);
    return '<section class="aff-bar" aria-label="합격 대비 추천">' +
      '<span class="aff-bar-tag">추천</span>' +
      items.map(function (it) {
        return '<a class="aff-bar-item" href="' + it.u + '" target="_blank" rel="noopener noreferrer sponsored">' +
          '<b>' + esc(it.t) + '</b>' +
          '<span class="aff-bar-sub">' + esc(it.s) + '</span>' +
          '<span class="aff-bar-go">쿠팡 →</span></a>';
      }).join("") +
      '<p class="aff-bar-disc">' + AFF_DISCLOSURE_BAR + '</p>' +
      "</section>";
  }

  function noticeBox(c) {
    return '<div class="notice info"><span class="ico">ℹ️</span><div>' + c.notice + "</div></div>";
  }

  /* ---------------------------------------------------------------- 회차 목록 */
  /* 회차 실제 문항 수에 맞춘 시험 시간 — 기출 회차 문항 수가 현행 구성과 다르면 비례로 환산한다 */
  function roundMinutes(c, n) {
    if (!n) return c.minutes;
    if (n >= c.total * 0.75) return Math.round(n * (c.minutes / c.total));
    return c.minutes;
  }
  function roundMinuteRange(c) {
    var mins = c.rounds.map(function (r) { return roundMinutes(c, r.qs.length); });
    var mn = Math.min.apply(null, mins), mx = Math.max.apply(null, mins);
    return mn === mx ? mn + "분" : mn + "~" + mx + "분";
  }
  function roundSubIds(r) {
    var ids = {}, out = [];
    r.qs.forEach(function (q) { if (!ids[q.s]) { ids[q.s] = 1; out.push(q.s); } });
    return out;
  }
  /* 그 회차 문항이 실제로 쓰는 과목 목록 (구 화학분석기사 회차는 구 4과목으로 표시) */
  function roundSubjectsOf(c, r) {
    var all = c.allSubjects || c.subjects;
    var list = roundSubIds(r).map(function (id) {
      for (var i = 0; i < all.length; i++) if (all[i].id === id) return all[i];
      return null;
    }).filter(Boolean);
    if (list.length) return list;
    return (r.subs && r.subs.length) ? r.subs : c.subjects;
  }
  /* 회차 카드 하단 과목 표기 — 카드마다 실제 문항 데이터에서 계산한다 */
  function roundSubLabel(c, r) {
    if (c.id === "hg" && r.qs.length === 100) return "구 5과목 → 4과목 재배치";
    if (r.src === "최근 회차 복원") return "복원 문항";
    var ids = roundSubIds(r);
    if (c.subjectWord === "구간") return "단일 과목";
    if (c.id === "ry" && ids.every(function (k) { return k >= 6; })) return "구 4과목";
    return ids.length + "과목";
  }
  /* 구(2022년 이전) 5과목 100문항 회차 — 원래 과목 구간(20문항)으로도 나눠 볼 수 있게 한다 */
  function roundBlockGroups(c, r) {
    if (!r || c.id !== "hg" || r.qs.length !== 100) return null;
    var out = [];
    for (var i = 0; i < 5; i++) {
      var from = i * 20 + 1, to = from + 19;
      out.push({ id: "n" + (i + 1), from: from, to: to, short: from + "~" + to + "번", name: "구 " + (i + 1) + "과목 (" + from + "~" + to + "번)", count: 0 });
    }
    r.qs.forEach(function (q) {
      for (var i = 0; i < out.length; i++) if (q.n >= out[i].from && q.n <= out[i].to) { out[i].count++; break; }
    });
    return out;
  }
  function renderRounds(c) {
    var html = navTabs("rounds");
    var cnt = c.rounds.map(function (r) { return r.qs.length; });
    var mn = Math.min.apply(null, cnt), mx = Math.max.apply(null, cnt);
    var perTxt = mn === mx ? "회차당 " + mn + "문항" : "회차별 " + mn + "~" + mx + "문항";
    var minTxt = " / " + roundMinuteRange(c);
    html += '<div class="section-head"><div><h2>' + c.name + " 기출 회차</h2>" +
      "<p>" + c.rounds.length + "회차 · " + c.bank.length.toLocaleString() + "문항 · " + perTxt + minTxt + "</p></div></div>";
    html += '<div class="round-grid">' + c.rounds.map(function (r) {
      var noex = r.qs.filter(function (q) { return !q.e; }).length;
      return '<button type="button" class="round-card' + (r.src === "최근 회차 복원" ? " yt" : "") + '" data-act="start-round" data-round="' + r.id + '">' +
        '<span class="rc-top"><b>' + esc(r.label) + "</b><span class=\"rc-date\">" + String(r.date || "").replace(/-/g, ".") + "</span></span>" +
        '<span class="rc-mid">' + r.qs.length + "문항 · " + roundMinutes(c, r.qs.length) + "분 · " + esc(roundSubLabel(c, r)) + "</span>" +
        '<span class="rc-mid">' + (noex ? "해설 " + (r.qs.length - noex) + "문항 제공" : "전 문항 해설 수록") + "</span>" +
        '<span class="rc-go">시험 시작 →</span></button>';
    }).join("") + "</div>";
    html += '<div class="notice"><span class="ico">📄</span><div>모든 문항은 한국산업인력공단(Q-Net) 공개 기출 원문을 전자문제집 CBT(comcbt)에서 그대로 옮겼습니다. ' +
      "문항 번호·보기 4개·정답·" + (c.subjectWord === "구간" ? "구간" : "과목") + " 구분을 회차별로 검증했습니다. 복원 회차는 공개 기출이 아니므로 문항 수가 실제와 다를 수 있습니다.</div></div>";
    $main.innerHTML = html;
  }

  /* ---------------------------------------------------------------- 모의고사 설정 */
  function renderMock(c) {
    var html = navTabs("mock");
    html += '<div class="section-head"><div><h2>실전 랜덤 모의고사</h2><p>' + c.mockDesc + "</p></div></div>";

    html += '<div class="setup-grid">';
    if (c.id === "ry") {
      html += setupBox("기출 구성 그대로 (5과목)", "100문항 · 150분", "2020~2022년 신 기출 구성 · 과목별 20문항", "mock-start", "ry-100", "100문항 시작");
      html += setupBox("현행 출제기준 4과목", "80문항 · 120분", "2023년 이후 4과목 체계로 기출 문항을 재배치 · 과목별 20문항", "mock-start", "ry-80", "80문항 시작");
    } else if (c.id === "sa") {
      html += setupBox("2027 개편 구성 (5과목)", "100문항 · 150분", "2027.1.1~ 출제기준 그대로 · 전기설비 + 화학설비를 「전기 및 화학설비 안전관리」 한 과목(20문항)으로 통합 · 과목별 20문항", "mock-start", "sa-27", "100문항 시작");
      html += setupBox("2026년까지 기출 구성 (6과목)", "120문항 · 180분", "수록 기출 회차와 같은 2024~2026 출제기준 구성 · 6과목별 20문항", "mock-start", "sa-std", "120문항 시작");
    } else if (c.id === "gs") {
      html += setupBox("2027 개편 구성 (4과목)", "80문항 · 120분", "2027.1.1~ 출제기준 그대로 · 가스법령활용 / 가스사고예방관리 / 가스설비관리 / 가스특성활용 각 20문항", "mock-start", "gs-27", "80문항 시작");
      html += setupBox("2026년까지 기출 구성 (5과목)", "100문항 · 150분", "수록 기출 회차와 같은 2024~2026 출제기준 구성 · 5과목별 20문항", "mock-start", "gs-std", "100문항 시작");
    } else if (c.id === "da") {
      html += setupBox("2026 개편 구성 (4과목)", "80문항 · 120분", "2026.1.1~ 출제기준 그대로 · 대기환경관리(개론+법규) / 연소공학 / 대기오염방지기술 / 대기오염공정시험기준 각 20문항", "mock-start", "da-26", "80문항 시작");
      html += setupBox("2025년까지 기출 구성 (5과목)", "100문항 · 150분", "수록 기출 회차와 같은 기출 당시 구성 · 5과목별 20문항", "mock-start", "da-std", "100문항 시작");
    } else if (c.id === "su") {
      html += setupBox("2025 개편 구성 (4과목)", "80문항 · 120분", "2025.1.1~ 출제기준 그대로 · 수질오염개론(법규 포함) / 상하수도계획 / 수질오염방지기술 / 수질오염 공정시험기준 각 20문항", "mock-start", "su-25", "80문항 시작");
      html += setupBox("2024년까지 기출 구성 (5과목)", "100문항 · 150분", "수록 기출 회차와 같은 기출 당시 구성 · 5과목별 20문항", "mock-start", "su-std", "100문항 시작");
    } else if (c.id === "pw") {
      html += setupBox("2026 개편 구성 (4과목)", "80문항 · 120분", "2026.1.1~ 출제기준 그대로 · 폐기물 개론(법규 포함) / 폐기물 재활용 및 자원화 기술 / 폐기물 처분 기술 / 폐기물공정 시험기준 각 20문항", "mock-start", "pw-26", "80문항 시작");
      html += setupBox("2025년까지 기출 구성 (5과목)", "100문항 · 150분", "수록 기출 회차와 같은 기출 당시 구성 · 5과목별 20문항", "mock-start", "pw-std", "100문항 시작");
    } else {
      html += setupBox("기출 구성 그대로", c.total + "문항 · " + c.minutes + "분",
        c.subjects.length + "과목별 " + Math.round(c.total / c.subjects.length) + "문항씩 고르게 출제 · " + c.subjects.map(function (s) { return s.short || s.name; }).join(" / "),
        "mock-start", c.id + "-std", c.total + "문항 시작");
    }
    html += "</div>";

    if (c.id === "ry") {
      html += '<div class="notice info" style="margin-top:18px"><span class="ico">🔄</span><div>' +
        "<b>현행 4과목 재배치 기준</b><br>" +
        "1과목 화학의 이해와 환경안전관리 ← 기존 5과목 환경·안전관리<br>" +
        "2과목 분석계획수립과 분석화학기초 ← 기존 1과목 화학분석 과정관리 + 4과목 시험법 밸리데이션<br>" +
        "3과목 화학물질특성분석 ← 기존 2과목 · 4과목 화학물질구조 및 표면분석 ← 기존 3과목<br>" +
        "기출에 없는 신규 범위(일반화학·표면분석 일부)는 포함되지 않으므로, 실제 시험 범위는 큐넷 출제기준으로 확인하세요." +
        "<br><br><b>랜덤 모의고사는 신 기출(2020~2022년 8회차 · 5과목 800문항)에서 과목별로 고르게 뽑습니다.</b> " +
        "구 화학분석기사 22회차(4과목 80문항)는 회차 목록·연습 모드·오답노트에서 풀 수 있습니다." +
        "</div></div>";
    } else if (c.id === "sa") {
      html += '<div class="notice info" style="margin-top:18px"><span class="ico">ℹ️</span><div>' +
        "<b>2027.1.1 시행 산업안전기사 필기 5과목 구성</b><br>" +
        "1과목 산업재해 예방 및 안전보건교육 / 2과목 인간공학 및 위험성평가·관리 / 3과목 기계·기구 및 설비 안전관리 / " +
        "<b>4과목 전기 및 화학설비 안전관리</b>(기존 4과목 전기설비 + 5과목 화학설비 통합, 20문항) / 5과목 건설공사 안전관리 — 과목당 20문항, 모두 100문항·150분." +
        "<br>통합 4과목은 전기·화학 기출을 합쳐 놓고 그중 20문항을 뽑습니다(전기·화학 각 몇 문항인지는 출제기준에 적혀 있지 않음). " +
        "과락도 통합 과목 점수 하나로 판정하므로 전기·화학 한쪽만 버리면 안 됩니다." +
        "</div></div>";
    } else if (c.id === "gs") {
      html += '<div class="notice info" style="margin-top:18px"><span class="ico">ℹ️</span><div>' +
        "<b>2027.1.1 시행 가스기사 필기 4과목 구성</b><br>" +
        "1과목 가스법령활용 / 2과목 가스사고예방관리 / 3과목 가스설비관리 / 4과목 가스특성활용 — 과목당 20문항, 모두 80문항·120분." +
        "<br>기출 재배치: 1과목 ← 구 가스안전관리(법령·시설·검사), 2과목 ← 구 연소공학(연소·폭발), 3과목 ← 구 가스설비, 4과목 ← 구 가스유체역학 + 가스계측기기." +
        "가스유체역학·연소공학·가스계측기기는 독립 과목에서 사라져 새 과목 안으로 들어가므로, 세부 출제 범위는 큐넷 2027~2029 출제기준 원문을 보세요." +
        "</div></div>";
    } else if (c.id === "da") {
      html += '<div class="notice info" style="margin-top:18px"><span class="ico">ℹ️</span><div>' +
        "<b>2026.1.1 시행 대기환경기사 필기 4과목 구성</b><br>" +
        "1과목 대기환경관리(구 대기오염개론 + 대기환경관계법규) / 2과목 연소공학 / 3과목 대기오염방지기술 / 4과목 대기오염공정시험기준 — 과목당 20문항, 모두 80문항·120분." +
        "<br>기출 재배치: 1과목은 구 1과목과 구 5과목 기출을 합쳐 뽑습니다. 법규 문항은 새 과목 안에 섞여 나오므로 버리지 말고 함께 풀어야 하고, 1과목 배점이 20문항 전체라 법규 비중이 줄었다고 보면 안 됩니다." +
        "</div></div>";
    } else if (c.id === "su") {
      html += '<div class="notice info" style="margin-top:18px"><span class="ico">ℹ️</span><div>' +
        "<b>2025.1.1 시행 수질환경기사 필기 4과목 구성</b><br>" +
        "1과목 수질오염개론(수질환경관계법규 포함) / 2과목 상하수도계획 / 3과목 수질오염방지기술 / 4과목 수질오염 공정시험기준 — 과목당 20문항, 모두 80문항·120분." +
        "<br>법규가 없어진 것이 아니라 1과목 안의 세부 항목으로 들어갔습니다. 2024년까지 5과목 기출은 과목 단위로 나눠 그대로 쓸 수 있습니다." +
        "</div></div>";
    } else if (c.id === "pw") {
      html += '<div class="notice info" style="margin-top:18px"><span class="ico">ℹ️</span><div>' +
        "<b>2026.1.1 시행 폐기물처리기사 필기 4과목 구성</b><br>" +
        "1과목 폐기물 개론(폐기물관계법규 포함) / 2과목 폐기물 재활용 및 자원화 기술 / 3과목 폐기물 처분 기술 / 4과목 폐기물공정 시험기준 — 과목당 20문항, 모두 80문항·120분." +
        "<br>기출 재배치: 2과목 ← 구 폐기물처리기술, 3과목 ← 구 폐기물소각 및 열회수, 1과목 ← 구 1과목 + 구 5과목(법규). 소각 연소계산은 3과목으로 옮겨 갔으므로 계산 문제를 2과목에서만 찾으면 놓칩니다." +
        "</div></div>";
    }

    html += '<div class="section-head"><div><h2>오답 집중 모의고사</h2><p>오답노트에 저장된 문항만 모아 다시 풉니다.</p></div></div>';
    var wc = wrongCount(c.id);
    html += '<button class="btn btn-outline" type="button" data-act="mock-wrong"' + (wc ? "" : " disabled") + ">" +
      "오답 " + wc + "문항으로 모의고사" + (wc ? "" : " (오답노트 비어 있음)") + "</button>";

    $main.innerHTML = html;
  }
  function setupBox(title, sub, desc, act, mode, btn) {
    return '<div class="setup-box"><h4>' + title + "</h4>" +
      '<p class="hint">' + sub + "</p>" +
      '<p style="font-size:13px;color:var(--ink-2);line-height:1.7;margin:0">' + desc + "</p>" +
      '<div class="setup-actions"><button class="btn btn-primary" type="button" data-act="' + act + '" data-mode="' + mode + '">' + btn + "</button></div></div>";
  }

  /* ---------------------------------------------------------------- 시험 */
  function startExam(opts) {
    /* opts: {mode, title, qs, minutes, subjects} */
    S.exam = {
      mode: opts.mode,
      title: opts.title,
      qs: opts.qs,
      subjects: opts.subjects,
      minutes: opts.minutes,
      answers: {},
      flags: {},
      idx: 0,
      startedAt: Date.now(),
      endsAt: Date.now() + opts.minutes * 60000,
      done: false
    };
    S.view = "exam";
    document.body.classList.add("exam-mode");
    render();
    startTimer();
  }

  function startRound(rid) {
    var c = CERT[S.cert];
    var r = c.rounds.filter(function (x) { return x.id === rid; })[0];
    if (!r) return;
    var qs = r.qs.map(function (q) { return q; });
    startExam({
      mode: "round", title: r.label + " 기출",
      qs: qs, minutes: roundMinutes(c, qs.length), subjects: roundSubjectsOf(c, r)
    });
  }

  function buildRandom(cert, mode) {
    var c = CERT[cert];
    var qs = [];
    if (cert === "ry") {
      var newBank = c.bank.filter(function (q) { return q.s >= 1 && q.s <= 5; });
      if (mode === "ry-80") {
        var subs = SUBJ_RY_NEW;
        subs.forEach(function (ns) {
          var pool = newBank.filter(function (q) { return ns.from.indexOf(q.s) >= 0; });
          var picked = shuffle(pool).slice(0, 20).map(function (q) {
            var o = {}; for (var k in q) o[k] = q[k];
            o.ms = ns.id; return o;
          });
          qs = qs.concat(picked);
        });
        return { qs: qs, subjects: subs, minutes: 120, title: "현행 4과목 모의고사 (80문항)" };
      }
      SUBJ_RY.forEach(function (s) {
        var pool = newBank.filter(function (q) { return q.s === s.id; });
        qs = qs.concat(shuffle(pool).slice(0, 20));
      });
      return { qs: qs, subjects: SUBJ_RY, minutes: 150, title: "실전 랜덤 모의고사 (100문항)" };
    }

    if (cert === "sa" && mode === "sa-27") {
      return buildReform(c, SUBJ_SA_2027, 20, 150, "2027 개편 모의고사 (5과목 100문항)");
    }
    if (cert === "gs" && mode === "gs-27") {
      return buildReform(c, SUBJ_GS_2027, 20, 120, "2027 개편 모의고사 (4과목 80문항)");
    }
    if (cert === "da" && mode === "da-26") {
      return buildReform(c, SUBJ_DA_2026, 20, 120, "2026 개편 모의고사 (4과목 80문항)");
    }
    if (cert === "su" && mode === "su-25") {
      return buildReform(c, SUBJ_SU_2025, 20, 120, "2025 개편 모의고사 (4과목 80문항)");
    }
    if (cert === "pw" && mode === "pw-26") {
      return buildReform(c, SUBJ_PW_2026, 20, 120, "2026 개편 모의고사 (4과목 80문항)");
    }

    /* 위험물 3종목 · 화학분석기사(기본): 과목(구간)별 동일 문항 수로 고르게 추출 */
    var per = Math.round(c.total / c.subjects.length);
    c.subjects.forEach(function (s) {
      var pool = c.bank.filter(function (q) { return q.s === s.id; });
      qs = qs.concat(shuffle(pool).slice(0, per));
    });
    qs = shuffle(qs);
    return { qs: qs, subjects: c.subjects, minutes: c.minutes,
             title: "실전 랜덤 모의고사 (" + qs.length + "문항)" };
  }

  /* 2027 개편 과목 체계로 기출을 다시 묶어 모의고사 구성 */
  function buildReform(c, subs, per, minutes, title) {
    var qs = [];
    subs.forEach(function (ns) {
      var from = ns.from || [ns.id];
      var pool = c.bank.filter(function (q) { return from.indexOf(q.s) >= 0; });
      qs = qs.concat(shuffle(pool).slice(0, per).map(function (q) {
        var o = {}; for (var k in q) o[k] = q[k];
        o.ms = ns.id; return o;
      }));
    });
    return { qs: shuffle(qs), subjects: subs, minutes: minutes, title: title };
  }

  function startMock(mode) {
    var b = buildRandom(S.cert, mode);
    startExam({ mode: "random", title: b.title, qs: b.qs, minutes: b.minutes, subjects: b.subjects });
  }

  function startWrongExam() {
    var c = CERT[S.cert];
    var w = wrongOf(S.cert);
    var qs = Object.keys(w).map(function (qid) { return findQ(S.cert, qid); }).filter(Boolean);
    if (!qs.length) { toast("오답노트가 비어 있습니다."); return; }
    qs = shuffle(qs);
    startExam({
      mode: "wrong", title: "오답 집중 모의고사 (" + qs.length + "문항)",
      qs: qs, minutes: Math.max(10, Math.ceil(qs.length * 1.1)), subjects: c.subjects
    });
  }

  function startTimer() {
    stopTimer();
    var e = S.exam;
    if (!e) return;
    $timer.classList.remove("hidden");
    var tick = function () {
      if (!S.exam || S.exam.done) { stopTimer(); return; }
      var left = (S.exam.endsAt - Date.now()) / 1000;
      $timer.textContent = hms(left);
      $timer.classList.toggle("warn", left <= 300);
      if (left <= 0) { stopTimer(); toast("시험 시간이 끝났습니다. 자동 제출합니다."); submitExam(true); }
    };
    tick();
    S.tick = setInterval(tick, 1000);
  }
  function stopTimer() {
    if (S.tick) { clearInterval(S.tick); S.tick = null; }
  }

  function subjOf(e, q) {
    if (q.ms) return q.ms;
    return q.s;
  }

  function renderExam() {
    var e = S.exam;
    if (!e) { go("home"); return; }
    var q = e.qs[e.idx];
    var c = CERT[S.cert];
    var answered = Object.keys(e.answers).length;
    var flagged = Object.keys(e.flags).filter(function (k) { return e.flags[k]; }).length;
    var subj = null;
    for (var i = 0; i < e.subjects.length; i++) if (e.subjects[i].id === subjOf(e, q)) subj = e.subjects[i];
    var tags = [];
    if (e.mode === "round") tags.push('<span class="tag src-round">' + esc(q.roundLabel) + " 기출</span>");
    else if (e.mode === "wrong") tags.push('<span class="tag src-yt">오답 재시험</span>');
    else tags.push('<span class="tag src-round">랜덤 출제</span>');
    if (subj) tags.push('<span class="tag subject">' + esc(subj.name) + "</span>");
    if (q.l) tags.push('<span class="tag law">법령·수치 참고</span>');

    var html = '<div class="exam-bar">' +
      '<div class="exam-title"><h2>' + esc(e.title) + "</h2></div>" +
      '<div class="spacer"></div>' +
      '<button class="btn btn-outline btn-sm" type="button" data-act="exam-submit">답안 제출</button>' +
      "</div>";

    html += '<div class="exam-layout"><div>' +
      '<div class="exam-progress" style="max-width:none;margin-bottom:14px">' +
        '<div class="progress-duo">' +
          '<div class="progress-bar pos"><i style="width:' + pct(e.idx + 1, e.qs.length) + '%"></i></div>' +
          '<div class="progress-bar marked"><i style="width:' + pct(answered, e.qs.length) + '%"></i></div>' +
        "</div>" +
        '<div class="label"><span><i class="lg pos"></i>문항 위치 ' + (e.idx + 1) + " / " + e.qs.length + "</span>" +
        "<span><i class=\"lg marked\"></i>답안 마킹 " + answered + " / " + e.qs.length + " · 표시 " + flagged + "</span></div>" +
      "</div>" +
      '<div class="q-card">' +
        '<div class="q-head"><div class="q-num"><b>' + (e.idx + 1) + '</b><span>/ ' + e.qs.length + "</span></div>" +
        '<div class="q-tags">' + tags.join("") +
          '<button type="button" class="flag-btn' + (e.flags[e.idx] ? " on" : "") + '" data-act="exam-flag">' +
          (e.flags[e.idx] ? "★ 표시됨" : "☆ 표시") + "</button></div></div>" +
        '<p class="q-text">' + fmt(q.q) + "</p>" +
        '<div class="options">' + q.o.map(function (o, oi) {
          var sel = e.answers[e.idx] === oi;
          return '<button type="button" class="option' + (sel ? " selected" : "") + '" data-act="exam-pick" data-c="' + oi + '">' +
            '<span class="mark">' + (oi + 1) + "</span><span>" + fmt(o) + "</span></button>";
        }).join("") + "</div>" +
        '<div class="q-nav"><div class="side">' +
          '<button class="btn btn-outline" type="button" data-act="exam-prev"' + (e.idx === 0 ? " disabled" : "") + ">← 이전</button>" +
          '<button class="btn btn-outline" type="button" data-act="exam-clear"' + (e.answers[e.idx] == null ? " disabled" : "") + ">답 지우기</button>" +
        "</div>" +
        (e.idx === e.qs.length - 1
          ? '<button class="btn btn-primary" type="button" data-act="exam-submit">마지막 문항 · 제출하기</button>'
          : '<button class="btn btn-primary" type="button" data-act="exam-next">다음 →</button>') +
        "</div>" +
      "</div></div>";

    /* OMR */
    html += '<aside class="omr-panel" id="omrPanel">' +
      '<div class="omr-head"><h3>OMR 답안지</h3><span>' + esc(c.name) + "</span>" +
      '<button class="omr-close" type="button" data-act="omr-close" aria-label="닫기">✕</button></div>' +
      '<div class="omr-counts">' +
        '<div class="omr-count done"><b>' + answered + "</b><span>답안</span></div>" +
        '<div class="omr-count todo"><b>' + (e.qs.length - answered) + "</b><span>미답</span></div>" +
        '<div class="omr-count flag"><b>' + flagged + "</b><span>표시</span></div>" +
      "</div>" +
      '<div class="omr-grid">' + e.qs.map(function (_, i) {
        var cls = "omr-cell";
        if (e.answers[i] != null) cls += " answered";
        if (e.flags[i]) cls += " flagged";
        if (i === e.idx) cls += " current";
        return '<button type="button" class="' + cls + '" data-act="exam-jump" data-i="' + i + '">' + (i + 1) +
          (e.flags[i] ? '<span class="dotflag"></span>' : "") + "</button>";
      }).join("") + "</div>" +
      '<div class="omr-legend"><span class="l-done"><i></i>답안 완료</span><span class="l-todo"><i></i>미답</span><span class="l-flag"><i></i>표시</span></div>' +
      '<button class="btn btn-primary omr-submit" type="button" data-act="exam-submit">답안 제출하고 채점</button>' +
      '<p class="omr-note">제출하면 즉시 채점됩니다.<br>미답 문항은 오답 처리됩니다.</p>' +
      "</aside></div>";

    html += '<button class="omr-toggle" type="button" data-act="omr-open">답안지 <span class="cnt">' + answered + "/" + e.qs.length + "</span></button>";
    html += '<div class="omr-backdrop" data-act="omr-close"></div>';

    $main.innerHTML = html;
  }

  function pickAnswer(c) {
    var e = S.exam; if (!e) return;
    e.answers[e.idx] = c;
    renderExam();
  }

  function submitExam(auto) {
    var e = S.exam; if (!e || e.done) return;
    var unanswered = e.qs.length - Object.keys(e.answers).length;
    if (!auto && unanswered > 0) {
      modal({
        title: "미답 문항이 " + unanswered + "개 있습니다",
        body: "지금 제출하면 미답 문항은 오답 처리됩니다. 제출할까요?",
        ok: "제출", cancel: "계속 풀기", danger: true,
        onOk: function () { doSubmit(); }
      });
      return;
    }
    doSubmit();
  }

  function doSubmit() {
    var e = S.exam; if (!e || e.done) return;
    e.done = true;
    stopTimer(); $timer.classList.add("hidden");
    document.body.classList.remove("exam-mode");

    var c = CERT[S.cert];
    var per = {}, wrongList = [];
    e.subjects.forEach(function (s) { per[s.id] = { ok: 0, n: 0 }; });
    var correct = 0, unanswered = 0;
    e.qs.forEach(function (q, i) {
      var sid = subjOf(e, q);
      if (!per[sid]) per[sid] = { ok: 0, n: 0 };
      per[sid].n++;
      var picked = e.answers[i];
      if (picked == null) { unanswered++; wrongList.push(q); return; }
      if (picked === q.a - 1) { correct++; per[sid].ok++; }
      else wrongList.push(q);
    });
    var total = e.qs.length;
    var score = Math.round((correct / total) * 1000) / 10;
    var subjPass = e.subjects.every(function (s) {
      if (!per[s.id] || !per[s.id].n) return true;
      return pct(per[s.id].ok, per[s.id].n) >= c.pass.each;
    });
    var pass = score >= c.pass.score && subjPass;

    /* 오답노트 저장 */
    wrongList.forEach(function (q) { addWrong(S.cert, q.qid); });

    var spent = Math.min(e.minutes * 60, Math.round((Date.now() - e.startedAt) / 1000));
    var rec = {
      cert: S.cert, title: e.title, score: score, pass: pass, total: total,
      correct: correct, date: nowISO(), mode: e.mode
    };
    addHist(rec);

    S.result = {
      exam: e, per: per, correct: correct, total: total, score: score, pass: pass,
      subjPass: subjPass, unanswered: unanswered, spent: spent, wrongList: wrongList,
      subjWord: c.subjectWord
    };
    S.exam = null;
    S.view = "result";
    render();
  }

  /* ---------------------------------------------------------------- 결과 */
  function renderResult() {
    var r = S.result; if (!r) { go("home"); return; }
    var e = r.exam, c = CERT[S.cert];
    var ringColor = r.pass ? "#0b7a55" : "#d92b3a";
    var html = navTabs("");

    html += '<div class="result-hero">' +
      '<div class="score-ring" style="--pct:' + r.score + ";--ring-color:" + ringColor + '">' +
        '<div class="inner"><b>' + r.score + '</b><span>100점 만점</span></div></div>' +
      '<div class="result-summary">' +
        '<span class="result-badge ' + (r.pass ? "pass" : "fail") + '">' + (r.pass ? "✔ 합격 기준 통과" : "✕ 합격 기준 미달") + "</span>" +
        "<h2>" + esc(e.title) + "</h2>" +
        "<p>" + esc(c.name) + " · " + r.total + "문항 · " + c.passNote + "</p>" +
        '<div class="result-kpis">' +
          "<div><b>" + r.correct + "</b><span>정답</span></div>" +
          "<div><b>" + (r.total - r.correct) + "</b><span>오답·미답</span></div>" +
          "<div><b>" + hms(r.spent) + "</b><span>소요 시간</span></div>" +
          "<div><b>" + pct(r.correct, r.total) + "%</b><span>정답률</span></div>" +
        "</div></div></div>";

    /* 제휴 추천 바 — 점수 요약 바로 아래(슬림) */
    html += affiliateBar(c);

    /* 과목/구간별 */
    html += '<div class="panel"><h3>' + (c.subjectWord === "구간" ? "구간별 정답률" : "과목별 정답률") +
      '<span class="sub">' + c.perNote + "</span></h3>";
    e.subjects.forEach(function (s) {
      var p = r.per[s.id] || { ok: 0, n: 0 };
      var val = pct(p.ok, p.n);
      var cls = val >= 60 ? "" : val >= 40 ? "mid" : "low";
      html += '<div class="subject-row"><div class="name">' + esc(s.name) + "</div>" +
        '<div class="bar"><i class="' + cls + '" style="width:' + val + '%"></i></div>' +
        '<div class="val">' + val + "% <small>(" + p.ok + "/" + p.n + ")</small></div></div>";
    });
    if (c.pass.each && !r.subjPass) {
      html += '<div class="notice warn" style="margin-top:14px"><span class="ico">⚠️</span><div>과목별 40점 미만인 과목이 있어 평균 점수와 관계없이 불합격입니다.</div></div>';
    }
    html += "</div>";

    /* 액션 */
    html += '<div class="result-actions">' +
      '<button class="btn btn-primary" type="button" data-act="retry-round">같은 회차 다시 풀기</button>' +
      (r.wrongList.length ? '<button class="btn btn-dark" type="button" data-act="solve-wrong-list">틀린 ' + r.wrongList.length + "문항 다시 풀기</button>" : "") +
      '<button class="btn btn-outline" type="button" data-act="nav" data-view="wrong">오답노트 보기</button>' +
      '<button class="btn btn-outline" type="button" data-act="nav" data-view="rounds">회차 목록</button>' +
      '<button class="btn btn-outline" type="button" data-act="nav" data-view="home">홈</button>' +
      "</div>";

    /* 케미테크 노트 링크 (결과 화면, 슬림) */
    html += siteLinks("center");

    /* 문항별 해설 */
    html += '<div class="section-head"><div><h2>문항별 채점 · 해설</h2><p>틀린 문항은 자동으로 오답노트에 저장되었습니다.</p></div>' +
      '<button class="btn btn-outline btn-sm" type="button" data-act="review-all">해설 모두 펼치기</button></div>';
    html += '<div id="reviewList">' + e.qs.map(function (q, i) {
      var picked = e.answers[i];
      var ok = picked === q.a - 1;
      var myAns = picked == null ? "미답" : (picked + 1) + "번";
      var subj = null;
      for (var k = 0; k < e.subjects.length; k++) if (e.subjects[k].id === subjOf(e, q)) subj = e.subjects[k];
      return '<div class="review-item ' + (ok ? "ok" : "ng") + ' collapsed" id="rev' + i + '">' +
        '<div class="review-head"><div class="q">' + (i + 1) + ". " + fmt(q.q) + "</div>" +
        '<span class="' + (ok ? "mark-ok" : "mark-ng") + '">' + (ok ? "정답" : "오답") + "</span></div>" +
        '<div class="review-src">' +
          '<span class="tag src-round">' + esc(q.roundLabel) + " 기출</span>" +
          (subj ? '<span class="tag subject">' + esc(subj.short || subj.name) + "</span>" : "") +
          (q.l ? '<span class="tag law">법령·수치 참고</span>' : "") +
          (q.r ? '<span class="tag">정답률 ' + esc(q.r) + "</span>" : "") +
        "</div>" +
        '<div class="review-ans">내 답 <b>' + myAns + "</b> · 정답 <b>" + (q.a) + "번 " + fmt(q.o[q.a - 1] || "") + "</b></div>" +
        '<div class="review-exp">' + (q.e ? fmt(q.e) : '<span style="color:var(--muted)">이 문항은 공개된 해설이 없습니다. 정답과 보기를 참고하세요.</span>') + "</div>" +
        '<button class="btn btn-outline btn-sm review-toggle" type="button" data-act="review-toggle" data-i="' + i + '">해설 보기</button>' +
        "</div>";
    }).join("") + "</div>";

    $main.innerHTML = html;
  }

  /* ---------------------------------------------------------------- 연습 */
  function renderPractice() {
    if (S.practice && S.practice.started) return renderPracticeCard();
    var c = CERT[S.cert];
    var html = navTabs("practice");
    html += '<div class="section-head"><div><h2>연습 모드</h2><p>범위를 고르고 한 문항씩 풉니다. 보기를 고르면 정답과 해설이 바로 나옵니다.</p></div></div>';

    html += '<div class="setup-grid">' +
      '<div class="setup-box"><h4>회차 범위</h4>' +
        '<p class="hint">전체 회차 또는 한 회차만 골라 풉니다.</p>' +
        '<div class="chips" data-group="round">' +
          '<button type="button" class="chip on" data-act="p-filter" data-group="round" data-value="all">전체 <span class="n">' + c.bank.length + "</span></button>" +
          c.rounds.map(function (r) {
            return '<button type="button" class="chip" data-act="p-filter" data-group="round" data-value="' + r.id + '">' +
              esc(r.short) + ' <span class="n">' + r.qs.length + "</span></button>";
          }).join("") +
        "</div></div>" +
      '<div class="setup-box"><h4>' + (c.subjectWord === "구간" ? "구간" : "과목") + " 범위</h4>" +
        '<p class="hint" id="pSubjHint">' + (c.subjectWord === "구간" ? "문항 번호 20문항 단위 구간입니다." : "회차를 고르면 그 회차의 실제 과목 구성으로 바뀝니다.") + "</p>" +
        '<div class="chips" data-group="subj" id="pSubjChips">' + practiceSubjChipsHTML() + "</div>" +
        '<div id="pBlockChips"></div>' +
        '<div class="setup-box" style="border:0;padding:12px 0 0;margin-top:6px"><h4>문항 상태</h4>' +
        '<div class="chips" data-group="scope">' +
          '<button type="button" class="chip on" data-act="p-filter" data-group="scope" data-value="all">전체 문항</button>' +
          '<button type="button" class="chip" data-act="p-filter" data-group="scope" data-value="wrong">오답만 (' + wrongCount(S.cert) + ")</button>" +
        "</div></div>" +
      "</div></div>" +
      '<div class="setup-actions"><button class="btn btn-primary btn-lg" type="button" data-act="p-start">연습 시작</button>' +
      '<span class="hint-inline" id="pCount"></span></div>';

    $main.innerHTML = html;
    S.practice = { started: false, filter: { round: "all", subj: "all", scope: "all" }, idx: 0, list: [], picked: {}, revealed: {} };
    updatePCount();
  }

  function updatePCount() {
    var p = S.practice; if (!p) return;
    var list = practiceList();
    var el = document.getElementById("pCount");
    if (el) el.textContent = list.length + "문항이 선택되었습니다.";
    p.preview = list;
  }

  function practiceList() {
    var c = CERT[S.cert], f = S.practice.filter;
    var w = wrongOf(S.cert);
    return c.bank.filter(function (q) {
      if (f.round !== "all" && q.rid !== f.round) return false;
      if (f.subj !== "all" && !matchPracticeSubj(q, f.subj)) return false;
      if (f.scope === "wrong" && !w[q.qid]) return false;
      return true;
    });
  }

  function practiceRound() {
    var c = CERT[S.cert], f = S.practice && S.practice.filter;
    if (!f || f.round === "all") return null;
    for (var i = 0; i < c.rounds.length; i++) if (c.rounds[i].id === f.round) return c.rounds[i];
    return null;
  }
  function practiceBlocks() {
    var c = CERT[S.cert], r = practiceRound();
    return roundBlockGroups(c, r);
  }
  function matchPracticeSubj(q, v) {
    if (String(v).charAt(0) === "n") {
      var blocks = practiceBlocks() || [];
      for (var i = 0; i < blocks.length; i++) if (blocks[i].id === v) return q.n >= blocks[i].from && q.n <= blocks[i].to;
      return false;
    }
    return String(q.s) === String(v);
  }
  /* 회차를 고른 상태면 그 회차에 실제로 있는 과목만, 전체면 종목 전체 과목을 보여 준다 */
  function practiceSubjChipsHTML() {
    var c = CERT[S.cert];
    var r = practiceRound();
    var groups = [];
    var scope = r ? r.qs : c.bank;
    var list = (c.allSubjects || c.subjects);
    roundSubIds({ qs: scope }).forEach(function (id) {
      var s = null;
      for (var i = 0; i < list.length; i++) if (list[i].id === id) s = list[i];
      groups.push({ id: String(id), short: (s && (s.short || s.name)) || ("과목 " + id), n: scope.filter(function (q) { return q.s === id; }).length });
    });
    var html = '<button type="button" class="chip on" data-act="p-filter" data-group="subj" data-value="all">전체 <span class="n">' + scope.length + "</span></button>" +
      groups.map(function (g) {
        return '<button type="button" class="chip" data-act="p-filter" data-group="subj" data-value="' + esc(g.id) + '">' + esc(g.short) +
          ' <span class="n">' + g.n + "</span></button>";
      }).join("");
    var hint = document.getElementById("pSubjHint");
    if (hint) hint.textContent = r
      ? (c.id === "hg" && r.qs.length === 100
        ? "이 회차는 2022년 이전 5과목 100문항을 현행 4과목으로 재배치했습니다. 아래 구 5과목 구간으로도 나눌 수 있습니다."
        : "이 회차(" + r.qs.length + "문항)의 실제 과목 구성입니다.")
      : (c.subjectWord === "구간" ? "문항 번호 20문항 단위 구간입니다." : "회차를 고르면 그 회차의 실제 과목 구성으로 바뀝니다.");
    var box = document.getElementById("pBlockChips");
    if (box) {
      var blocks = roundBlockGroups(c, r);
      box.innerHTML = blocks
        ? '<p class="hint" style="margin-top:10px">구 5과목 구간</p><div class="chips" data-group="subj">' +
          blocks.map(function (b) {
            return '<button type="button" class="chip" data-act="p-filter" data-group="subj" data-value="' + b.id + '">' + esc(b.short) +
              ' <span class="n">' + b.count + "</span></button>";
          }).join("") + "</div>"
        : "";
    }
    return html;
  }

  function startPractice(qs, title) {
    if (!qs.length) { toast("조건에 맞는 문항이 없습니다."); return; }
    S.practice = S.practice || {};
    S.practice.started = true;
    S.practice.list = qs;
    S.practice.idx = 0;
    S.practice.picked = {};
    S.practice.revealed = {};
    S.practice.title = title || "연습";
    S.practice.correct = 0;
    S.practice.solved = 0;
    S.view = "practice";
    render();
  }

  function renderPracticeCard() {
    var p = S.practice, c = CERT[S.cert];
    if (p.idx >= p.list.length) return renderPracticeDone();
    var q = p.list[p.idx];
    var picked = p.picked[p.idx];
    var revealed = p.revealed[p.idx];
    var subj = null;
    var subjList = c.allSubjects || c.subjects;
    for (var i = 0; i < subjList.length; i++) if (subjList[i].id === q.s) subj = subjList[i];

    var html = '<div class="practice-top">' +
      '<button class="btn btn-outline btn-sm" type="button" data-act="p-exit">← 범위 설정</button>' +
      '<div class="practice-progress">' + (p.idx + 1) + " / " + p.list.length + " · 정답 " + p.correct + " / 푼 문항 " + p.solved + "</div>" +
      "</div>";

    html += '<div class="q-card">' +
      '<div class="q-head"><div class="q-num"><b>' + (p.idx + 1) + '</b><span>/ ' + p.list.length + "</span></div>" +
      '<div class="q-tags"><span class="tag src-round">' + esc(q.roundLabel) + " 기출</span>" +
      (subj ? '<span class="tag subject">' + esc(subj.short || subj.name) + "</span>" : "") +
      (q.l ? '<span class="tag law">법령·수치 참고</span>' : "") + "</div></div>" +
      '<p class="q-text">' + fmt(q.q) + "</p>" +
      '<div class="options">' + q.o.map(function (o, oi) {
        var cls = "option";
        if (revealed) {
          if (oi === q.a - 1) cls += " correct";
          else if (picked === oi) cls += " wrong";
        } else if (picked === oi) cls += " selected";
        return '<button type="button" class="' + cls + '" data-act="' + (revealed ? "noop" : "p-pick") + '" data-c="' + oi + '"' + (revealed ? " disabled" : "") + ">" +
          '<span class="mark">' + (oi + 1) + "</span><span>" + fmt(o) + "</span></button>";
      }).join("") + "</div>";

    if (revealed) {
      var ok = picked === q.a - 1;
      html += '<div class="answer-box ' + (ok ? "ok" : "ng") + '">' +
        '<div class="verdict">' + (ok ? "✔ 정답입니다" : "✕ 오답입니다") + "</div>" +
        '<div class="ans-line">정답 ' + q.a + "번 · " + fmt(q.o[q.a - 1] || "") + (q.r ? " · 정답률 " + esc(q.r) : "") + "</div>" +
        '<div class="exp">' + (q.e ? fmt(q.e) : '<span style="color:var(--muted)">공개된 해설이 없는 문항입니다.</span>') + "</div></div>";
    }

    html += '<div class="q-nav"><div class="side">' +
      '<button class="btn btn-outline" type="button" data-act="p-prev"' + (p.idx === 0 ? " disabled" : "") + ">← 이전</button>" +
      "</div>" +
      '<div class="side">' +
      '<button class="btn btn-primary" type="button" data-act="p-next">' + (p.idx === p.list.length - 1 ? "마치고 결과 보기" : "다음 →") + "</button></div></div></div>";

    $main.innerHTML = html;
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  function renderPracticeDone() {
    var p = S.practice;
    var acc = p.solved ? Math.round((p.correct / p.solved) * 1000) / 10 : 0;
    var html = '<div class="result-hero">' +
      '<div class="score-ring" style="--pct:' + acc + ";--ring-color:#1f56d6\"><div class=\"inner\"><b>" + acc + "</b><span>정답률</span></div></div>" +
      '<div class="result-summary"><span class="result-badge pass">연습 완료</span>' +
      "<h2>" + p.list.length + "문항 연습을 마쳤습니다</h2>" +
      "<p>푼 문항 " + p.solved + " · 정답 " + p.correct + " · 오답 " + (p.solved - p.correct) + "</p>" +
      '<div class="result-actions">' +
        '<button class="btn btn-primary" type="button" data-act="p-restart">같은 범위 다시 풀기</button>' +
        '<button class="btn btn-outline" type="button" data-act="p-exit">범위 바꾸기</button>' +
        '<button class="btn btn-outline" type="button" data-act="nav" data-view="wrong">오답노트</button>' +
      "</div></div></div>";
    $main.innerHTML = html;
  }

  /* ---------------------------------------------------------------- 오답노트 */
  function renderWrong(c) {
    var w = wrongOf(S.cert);
    var ids = Object.keys(w).sort(function (a, b) {
      return new Date(w[b].t) - new Date(w[a].t);
    });
    var html = navTabs("wrong");
    html += '<div class="section-head"><div><h2>오답노트</h2><p>' + esc(c.name) + "에서 틀린 문항 " + ids.length + "개 · 브라우저에만 저장됩니다.</p></div>" +
      (ids.length ? '<div style="display:flex;gap:8px"><button class="btn btn-dark btn-sm" type="button" data-act="solve-wrong-list">전체 다시 풀기</button>' +
      '<button class="btn btn-danger btn-sm" type="button" data-act="wrong-clear">전체 삭제</button></div>' : "") + "</div>";

    /* 제휴 추천 바 — 오답노트 상단 요약 아래(슬림) */
    html += affiliateBar(c);

    if (!ids.length) {
      html += '<div class="empty-state"><div class="big">🔁</div><h3>오답노트가 비어 있습니다</h3>' +
        "<p>모의고사를 풀면 틀린 문항이 여기에 자동으로 쌓입니다.</p>" +
        '<div style="margin-top:18px"><button class="btn btn-primary" type="button" data-act="nav" data-view="rounds">기출 회차 풀러 가기</button></div></div>';
    } else {
      html += ids.map(function (qid) {
        var q = findQ(S.cert, qid);
        if (!q) return "";
        return '<div class="note-item">' +
          '<div class="meta"><span class="tag src-round">' + esc(q.roundLabel) + " 기출</span>" +
          (q.l ? '<span class="tag law">법령·수치 참고</span>' : "") +
          '<span class="tag">' + w[qid].c + "회 틀림</span>" +
          '<span class="tag">' + esc(dayLabel(w[qid].t)) + "</span></div>" +
          '<div class="qtext">' + (q.n) + ". " + fmt(q.q) + "</div>" +
          '<div class="review-ans">정답 <b>' + q.a + "번 " + fmt(q.o[q.a - 1] || "") + "</b></div>" +
          '<div class="row"><div style="display:flex;gap:8px">' +
            '<button class="btn btn-outline btn-sm" type="button" data-act="wrong-open" data-qid="' + esc(qid) + '">문항 풀기</button>' +
            '<button class="btn btn-danger btn-sm" type="button" data-act="wrong-del" data-qid="' + esc(qid) + '">삭제</button>' +
          "</div></div></div>";
      }).join("");
    }
    $main.innerHTML = html;
  }

  /* ---------------------------------------------------------------- 실기 저장소 */
  function silgiRecAll() { return store(LS_SILGI) || {}; }
  function silgiRecOf(cert) { var r = silgiRecAll(); return r[cert] || {}; }
  function recordSilgi(cert, item, grade, pts, my) {
    var all = silgiRecAll();
    all[cert] = all[cert] || {};
    all[cert][item.id] = { g: grade, p: pts, my: String(my || "").slice(0, 600), t: nowISO() };
    store(LS_SILGI, all);
  }
  function delSilgi(cert, id) { var all = silgiRecAll(); if (all[cert]) { delete all[cert][id]; store(LS_SILGI, all); } }
  function clearSilgi(cert) { var all = silgiRecAll(); all[cert] = {}; store(LS_SILGI, all); }
  function silgiWrongOf(cert) {
    var rec = silgiRecOf(cert);
    return Object.keys(rec).map(function (id) {
      return { id: id, g: rec[id].g, p: rec[id].p, my: rec[id].my, t: rec[id].t };
    }).filter(function (x) { return x.g !== "full"; })
      .sort(function (a, b) { return new Date(b.t) - new Date(a.t); });
  }
  function silgiItem(cert, id) {
    var l = SILGI[cert];
    for (var i = 0; i < l.length; i++) if (l[i].id === id) return l[i];
    return null;
  }
  function normKw(s) {
    return String(s == null ? "" : s).toLowerCase()
      .replace(/\s+/g, "").replace(/[(),·ㆍ]/g, "").replace(/[－–—]/g, "-");
  }
  function silgiRoundList(cert) {
    var map = {}, order = [];
    SILGI[cert].forEach(function (x) {
      if (!x.r || x.r === "type") return;
      if (!map[x.r]) { map[x.r] = { r: x.r, label: x.src.replace(/ 복원$/, ""), n: 0 }; order.push(x.r); }
      map[x.r].n++;
    });
    return order.sort(function (a, b) {
      if (a === "work") return 1;
      if (b === "work") return -1;
      return a < b ? 1 : (a > b ? -1 : 0);
    }).map(function (k) { return map[k]; });
  }

  /* ---------------------------------------------------------------- 실기 홈 */
  function renderSilgi(c) {
    var bank = SILGI[c.id] || [];
    var rec = silgiRecOf(c.id);
    var done = Object.keys(rec).length;
    var wrong = silgiWrongOf(c.id).length;
    var cats = (SILGI_CATS[c.id] || []).map(function (cat) {
      var n = bank.filter(function (x) { return x.cat === cat; }).length;
      return '<button type="button" class="menu-card" data-act="s-start" data-cat="' + esc(cat) + '">' +
        '<span class="badge-count">' + n + '문항</span>' +
        '<span class="icon">' + (SILGI_ICON[cat] || "?") + '</span>' +
        '<span class="card-title">' + esc(cat) + '</span>' +
        '<span class="card-desc">' + esc(SILGI_DESC[cat] || "") + '</span>' +
        '<span class="go">풀어보기 →</span></button>';
    }).join("");
    var roundList = silgiRoundList(c.id);
    var rounds = roundList.map(function (r) {
      return '<button type="button" class="round-card yt" data-act="s-round" data-round="' + esc(r.r) + '">' +
        '<span class="rc-top"><b>' + esc(r.label) + '</b><span class="rc-date">' + r.n + '문항</span></span>' +
        '<span class="rc-mid">실기 필답형 문항 전체</span>' +
        '<span class="rc-go">응시하기 →</span></button>';
    }).join("");
    var isWork = !!c.silgiWork;

    var html = navTabs("silgi");
    html += '<section class="hero silgi">' +
      '<div class="hero-top"><span class="pill"><span class="dot"></span>' + esc(c.name) + ' 실기 대비</span>' +
        '<span class="pill">' + (isWork ? "필답형 + 작업형 " : "필답형 ") + bank.length + '문항</span></div>' +
      '<h1>직접 써 보고,<br><em>모범답안으로 채점하는 실기</em></h1>' +
      '<p class="lead">답안을 타이핑하고 모범답안·채점 키워드와 비교해 스스로 채점합니다. ' + c.silgiLead + '</p>' +
      '<div class="hero-stats">' +
        '<div class="hero-stat"><b>' + bank.length + '</b><span>실기 문항</span></div>' +
        '<div class="hero-stat"><b>' + (SILGI_CATS[c.id] || []).length + '영역</b><span>영역별 풀이</span></div>' +
        '<div class="hero-stat"><b>' + (roundList.length || "출제유형") + '</b><span>' + (roundList.length ? "복원 회차 세트" : "출제기준 기반") + '</span></div>' +
        '<div class="hero-stat"><b>' + done + '</b><span>내가 푼 문항</span></div>' +
      '</div></section>';

    html += '<div class="section-head"><h2>실전 모의고사</h2><p>배점을 합산해 100점 만점 60점 기준으로 판정합니다.</p></div>' +
      '<div class="panel" style="display:flex;gap:10px;flex-wrap:wrap;align-items:center">' +
        '<button class="btn btn-primary btn-lg" type="button" data-act="s-random" data-n="' + (isWork ? 15 : 20) + '">실기 랜덤 ' + (isWork ? 15 : 20) + '문항</button>' +
        '<button class="btn btn-outline" type="button" data-act="s-random" data-n="30">실기 랜덤 30문항</button>' +
        '<button class="btn btn-outline" type="button" data-act="s-notes">실기 오답노트 <b style="color:var(--red)">' + wrong + '</b></button>' +
        '<span style="font-size:12.5px;color:var(--muted)">전 영역에서 고르게 섞어 출제합니다.</span>' +
      '</div>';

    if (rounds) {
      html += '<div class="section-head"><h2>회차별 실전 세트</h2><p>실제 시험 문항 구성으로 복원 문항 전체를 풉니다.</p></div>' +
        '<div class="round-grid">' + rounds + '</div>';
    }
    html += '<div class="section-head"><h2>영역별 풀이</h2><p>시험 직전에는 계산·반응식부터 정리하세요.</p></div>' +
      '<div class="menu-grid">' + cats + '</div>';

    html += '<div class="panel">' +
      '<h3>실기 채점은 이렇게</h3>' +
      '<div class="memo-grid2">' +
        '<div class="memo-card"><h4>1. 직접 답안 작성</h4><ul><li>반응식·계산과정·법령 숫자를 직접 타이핑합니다.</li><li>계산 문제는 식과 단위까지 쓰면 채점이 정확해집니다.</li></ul></div>' +
        '<div class="memo-card"><h4>2. 키워드 자동 대조</h4><ul><li>[모범답안 & 채점 키워드 확인]을 누르면 키워드가 표시됩니다.</li><li>내 답안에 포함된 키워드 수를 자동으로 세어 참고 점수를 보여줍니다.</li></ul></div>' +
        '<div class="memo-card"><h4>3. 자가채점</h4><ul><li>맞음(100 %)·부분점수(50 %)·틀림(0 %) 중 선택합니다.</li><li>틀린 문항은 <b>실기 오답노트</b>에 자동 저장됩니다.</li></ul></div>' +
        '<div class="memo-card"><h4>4. 배점 합산</h4><ul><li>문항 배점 합계로 60점 합격 기준을 판정합니다.</li><li>실제 실기는 100점 만점 60점 이상입니다.</li></ul></div>' +
      '</div>' +
      '<div class="memo-note">※ ' + (c.id === "ry"
        ? '실기 필답형은 공식 문제지가 공개되지 않아 공개 복원 문항과 응시 후기를 바탕으로 재구성했습니다. 작업형은 큐넷 공개문제(흡광광도법에 의한 인산전량 정량분석)의 과제·요구사항을 기준으로 정리했습니다.'
        : c.id === "ng"
          ? '실기 필답형은 공식 문제지가 공개되지 않아 공개 복원 CBT 문항(2023년 제4회, 2024년 제1~3회, 2025년 제1~3회, 2026년 제1~3회)을 바탕으로 재구성했습니다. 모범답안·해설은 현행 법령 기준이며, 실제 문구와 100% 같지 않을 수 있습니다.'
          : c.id === "gj"
            ? '실기 필답형은 공개 복원 문항(제47~80회)과 출제 유형을 바탕으로 재구성했습니다. 작업형은 큐넷 공개문제와 현장 절차를 기준으로 정리했습니다. 수치는 2024년 이후 개정 법령 기준입니다.'
            : c.id === "jy"
              ? '실기 필답형은 공식 문제지가 공개되지 않아 공개 복원 문항(2023년 제1·4회, 2024년 제3회, 2025년 제1~3회, 2026년 제4회)과 출제 유형을 바탕으로 재구성했습니다. 수치는 현행 법령 기준입니다.'
              : (c.id === "wi" || c.id === "da" || c.id === "su" || c.id === "pw")
                ? '실기 필답형은 공식 문제지가 공개되지 않아 큐넷 출제기준의 주요항목·세부항목과 그간의 출제 유형을 바탕으로 문항을 새로 구성했습니다(복원 문항이 아니므로 회차별 세트는 없습니다). 계산 문항은 식과 수치를 직접 검산했고, 법령·기준값은 응시 전 현행 조문으로 확인하세요.'
                : '실기 필답형은 공식 문제지가 공개되지 않아 공개 복원 문항과 출제 유형을 바탕으로 재구성했습니다. 수치는 현행 법령 기준입니다.') +
      '</div></div>';

    html += '<div style="margin-top:16px;display:flex;gap:8px;flex-wrap:wrap">' +
      '<button class="btn btn-ghost btn-sm" type="button" data-act="nav" data-view="memo">암기표 보기</button>' +
      '<button class="btn btn-ghost btn-sm" type="button" data-act="nav" data-view="home">← 필기 홈</button></div>';

    $main.innerHTML = html;
  }

  /* ---------------------------------------------------------------- 실기 풀이 */
  function startSilgi(cat, queue, count) {
    var cert = S.cert;
    var bank = SILGI[cert] || [];
    var list;
    if (queue) list = queue.slice();
    else if (cat === "all") list = shuffle(bank).slice(0, count || (CERT[cert].silgiWork ? 15 : 20));
    else list = shuffle(bank.filter(function (x) { return x.cat === cat; }));
    if (!list.length) { toast("출제할 문제가 없습니다."); return; }
    S.silgi = { queue: list, index: 0, revealed: false, text: "", results: {}, cat: cat || "all" };
    S.silgiResult = null;
    S.view = "s-exam";
    render();
  }
  function startSilgiRound(r) {
    var list = shuffle(SILGI[S.cert].filter(function (x) { return x.r === r; }));
    if (!list.length) { toast("해당 회차 문제가 없습니다."); return; }
    startSilgi("round", list);
  }

  function renderSilgiExam() {
    var s = S.silgi;
    if (!s) { S.view = "silgi"; render(); return; }
    if (s.index >= s.queue.length) { S.view = "s-result"; render(); return; }
    var item = s.queue[s.index];
    var rec = s.results[s.index];
    var got = 0, total = 0;
    Object.keys(s.results).forEach(function (k) {
      total += s.queue[k].pts; got += s.results[k].pts;
    });

    var kwHTML = "", matched = 0;
    if (s.revealed) {
      var my = normKw(s.text);
      matched = item.keys.filter(function (k) { return my.indexOf(normKw(k)) >= 0; }).length;
      kwHTML = '<div class="kw-box"><div class="kw-head">채점 키워드 <b>' + matched + ' / ' + item.keys.length + '</b> 포함</div>' +
        '<div class="kws">' + item.keys.map(function (k) {
          var hit = my.indexOf(normKw(k)) >= 0;
          return '<span class="kw' + (hit ? " hit" : "") + '">' + esc(k) + '</span>';
        }).join("") + '</div>' +
        '<div class="kw-note">키워드 일치율은 참고용입니다. 최종 채점은 아래 버튼으로 직접 선택하세요.</div></div>';
    }

    var gradeHTML = "";
    if (s.revealed && !rec) {
      gradeHTML = '<div class="grade-box"><div class="grade-title">자가채점</div><div class="grade-btns">' +
        '<button class="btn btn-grade full" type="button" data-act="s-grade" data-g="full">맞음 · ' + item.pts + '점</button>' +
        '<button class="btn btn-grade part" type="button" data-act="s-grade" data-g="part">부분점수 · ' + Math.round(item.pts / 2) + '점</button>' +
        '<button class="btn btn-grade none" type="button" data-act="s-grade" data-g="none">틀림 · 0점</button>' +
        '</div></div>';
    } else if (rec) {
      gradeHTML = '<div class="grade-done ' + rec.grade + '">채점 완료 · ' + rec.pts + ' / ' + item.pts + '점 (' +
        ({ full: "맞음", part: "부분점수", none: "틀림" }[rec.grade]) + ')</div>';
    }

    var html = navTabs("silgi");
    html += '<div class="practice-top"><div class="exam-title"><h2>' + esc(item.cat) + '</h2>' +
        '<span class="tag src-yt">' + esc(item.src) + '</span>' +
        '<span class="tag subject">' + item.pts + '점</span></div>' +
        '<div class="practice-progress">' + (s.index + 1) + ' / ' + s.queue.length + ' · 득점 ' + got + '점</div></div>' +
      '<div class="q-card silgi-card">' +
        '<div class="q-head"><div class="q-num"><b>' + String(s.index + 1).padStart(2, "0") + '</b><span>/ ' + s.queue.length + '</span></div>' +
          '<div class="q-tags"><span class="tag">실기 필답형</span><span class="tag">' + item.pts + '점 배점</span></div></div>' +
        '<p class="q-text">' + nl2br(item.q) + '</p>' +
        '<div class="answer-area"><label for="silgiInput">내 답안</label>' +
          '<textarea id="silgiInput" class="answer-input" rows="6" placeholder="답안을 직접 작성하세요. (반응식은 화살표 → 또는 = 사용)">' + esc(s.text) + '</textarea>' +
          (s.revealed
            ? '<div class="model-box"><div class="model-head">모범답안</div><div class="model-body">' + nl2br(item.model) + '</div>' +
                '<div class="model-head" style="margin-top:14px">해설</div><div class="model-body exp">' + nl2br(item.exp) + '</div></div>'
            : '<div class="text-hint">답안을 작성한 뒤 <b>[모범답안 &amp; 채점 키워드 확인]</b>을 누르세요.</div>') +
          kwHTML +
          (s.revealed && !rec ? '<div class="reveal-actions"><button class="btn btn-outline" type="button" data-act="s-hide">답안 가리고 다시 쓰기</button></div>' : '') +
        '</div>' + gradeHTML +
        '<div class="q-nav"><div class="side"><button type="button" class="btn btn-outline" data-act="s-prev"' + (s.index === 0 ? " disabled" : "") + '>← 이전</button></div>' +
          (rec
            ? '<button type="button" class="btn btn-primary" data-act="s-next">' + (s.index === s.queue.length - 1 ? "결과 보기" : "다음 문제 →") + '</button>'
            : (!s.revealed
              ? '<button type="button" class="btn btn-primary" data-act="s-reveal">모범답안 &amp; 채점 키워드 확인</button>'
              : '<span class="hint-inline">채점 버튼을 선택하면 다음으로 넘어갈 수 있습니다.</span>')) +
        '</div></div>' +
      '<div style="margin-top:14px;display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap">' +
        '<button class="btn btn-ghost btn-sm" type="button" data-act="s-home">← 실기 홈</button>' +
        '<button class="btn btn-ghost btn-sm" type="button" data-act="s-notes">실기 오답노트</button></div>';
    $main.innerHTML = html;
  }

  function renderSilgiResult() {
    var s = S.silgi;
    if (!s) { S.view = "silgi"; render(); return; }
    var c = CERT[S.cert];
    var total = 0, got = 0, full = 0, part = 0, none = 0;
    s.queue.forEach(function (it, i) {
      total += it.pts;
      var r = s.results[i];
      if (!r) { none++; return; }
      got += r.pts;
      if (r.g === "full") full++; else if (r.g === "part") part++; else none++;
    });
    var score = total ? Math.round(got / total * 100) : 0;
    var passed = score >= 60;
    var html = navTabs("silgi");
    html += '<div class="result-hero"><div class="score-ring" style="--pct:' + score + ';--ring-color:' + (passed ? "#0b7a55" : "#d92b3a") + '">' +
        '<div class="inner"><b>' + score + '</b><span>점 / 100</span></div></div>' +
      '<div class="result-summary"><span class="result-badge ' + (passed ? "pass" : "fail") + '">' + (passed ? "합격권" : "보완 필요") + '</span>' +
        '<h2>실기 자가채점 결과</h2>' +
        '<p>' + s.queue.length + '문항 · ' + got + ' / ' + total + '점. 실제 실기는 100점 만점 60점 이상이 합격입니다.</p>' +
        '<div class="result-kpis"><div><b>' + full + '</b><span>맞음</span></div><div><b>' + part + '</b><span>부분점수</span></div>' +
          '<div><b>' + none + '</b><span>틀림</span></div><div><b>' + score + '점</b><span>환산 점수</span></div></div>' +
      '</div></div>';
    html += affiliateBar(c);
    html += '<div class="panel" style="display:flex;gap:8px;flex-wrap:wrap">' +
      '<button class="btn btn-primary" type="button" data-act="s-retry-wrong">틀린 문항 다시 풀기</button>' +
      '<button class="btn btn-outline" type="button" data-act="s-home">실기 홈으로</button>' +
      '<button class="btn btn-ghost" type="button" data-act="s-notes">실기 오답노트</button></div>';
    $main.innerHTML = html;
  }

  function renderSilgiNotes(c) {
    var list = silgiWrongOf(c.id);
    var html = navTabs("silgi");
    html += '<div class="section-head"><div><h2>실기 오답노트 <span style="color:var(--blue)">' + list.length + '</span></h2>' +
      '<p>자가채점에서 틀림·부분점수로 기록한 문항이 모입니다. 브라우저에만 저장됩니다.</p></div></div>';
    html += affiliateBar(c);
    if (!list.length) {
      html += '<div class="empty-state"><div class="big">↺</div><h3>기록된 실기 오답이 없습니다</h3>' +
        '<p>실기 문제를 풀고 자가채점하면 여기에 저장됩니다.</p>' +
        '<div style="margin-top:18px"><button class="btn btn-primary" type="button" data-act="s-start" data-cat="all">실기 문제 풀기</button></div></div>';
      $main.innerHTML = html; return;
    }
    html += '<div class="panel" style="display:flex;gap:8px;flex-wrap:wrap">' +
      '<button class="btn btn-primary" type="button" data-act="s-retry-wrong">오답 전체 다시 풀기</button>' +
      '<button class="btn btn-outline" type="button" data-act="s-home">실기 홈</button>' +
      '<button class="btn btn-ghost" type="button" data-act="s-clear" style="margin-left:auto">전체 삭제</button></div>';
    html += list.map(function (w) {
      var it = silgiItem(c.id, w.id);
      if (!it) return "";
      return '<div class="note-item silgi">' +
        '<div class="meta"><span class="tag subject">' + esc(it.cat) + '</span>' +
          '<span class="tag src-yt">' + esc(it.src) + '</span>' +
          '<span class="tag" style="background:#fdecec;color:#b3261e">' + (w.g === "part" ? "부분점수" : "틀림") + ' · ' + w.p + '/' + it.pts + '점</span>' +
          '<span style="font-size:11.5px;color:var(--muted)">' + esc(dayLabel(w.t)) + '</span></div>' +
        '<div class="qtext">' + nl2br(it.q) + '</div>' +
        (w.my ? '<div class="mydraft"><b>내 답안</b><br>' + nl2br(w.my) + '</div>' : '') +
        '<details class="model-fold"><summary>모범답안 · 해설 보기</summary>' +
          '<div class="model-body">' + nl2br(it.model) + '</div>' +
          '<div class="model-body exp">' + nl2br(it.exp) + '</div></details>' +
        '<div class="row"><span></span><span style="display:flex;gap:6px">' +
          '<button class="btn btn-outline btn-sm" type="button" data-act="s-solve" data-id="' + esc(it.id) + '">다시 풀기</button>' +
          '<button class="btn btn-danger btn-sm" type="button" data-act="s-remove" data-id="' + esc(it.id) + '">삭제</button>' +
        '</span></div></div>';
    }).join("");
    $main.innerHTML = html;
  }

  function silgiGrade(g) {
    var s = S.silgi;
    if (!s) return;
    var item = s.queue[s.index];
    if (s.results[s.index]) return;
    var ta = document.getElementById("silgiInput");
    if (ta) s.text = ta.value;
    var ratio = g === "full" ? 1 : (g === "part" ? 0.5 : 0);
    var pts = Math.round(item.pts * ratio);
    s.results[s.index] = { grade: g, pts: pts };
    recordSilgi(S.cert, item, g, pts, s.text);
    if (g === "full") toast("채점 완료 · " + pts + "점");
    else toast("실기 오답노트에 저장했습니다.");
    render();
  }

  /* ---------------------------------------------------------------- 암기표 */
  function renderMemo(c) {
    var notes = (window.CC_NOTES || {})[c.id] || [];
    var idx = Math.min(S.memo[c.id] || 0, notes.length - 1);
    var html = navTabs("memo");
    html += '<div class="section-head"><div><h2>핵심 암기표</h2><p>' + c.memoDesc + "</p></div></div>";
    if (!notes.length) { $main.innerHTML = html + '<div class="empty-state"><h3>암기표를 불러오지 못했습니다</h3></div>'; return; }
    html += '<div class="tabs memo-tabs">' + notes.map(function (n, i) {
      return '<button type="button" class="tab' + (i === idx ? " on" : "") + '" data-act="memo-tab" data-i="' + i + '">' + esc(n.title) + "</button>";
    }).join("") + "</div>";
    html += '<div id="memoBody">' + renderNote(notes[idx]) + "</div>";
    $main.innerHTML = html;
  }

  function renderNote(n) {
    var html = "";
    if (n.lead) html += '<p class="memo-lead">' + n.lead + "</p>";
    (n.blocks || []).forEach(function (b) {
      if (b.type === "table") {
        html += '<div class="table-wrap"' + (b.title ? "" : "") + ">";
        html += "<table class=\"memo\">";
        if (b.caption) html += "<caption>" + b.caption + "</caption>";
        html += "<thead><tr>" + b.head.map(function (h) { return "<th>" + h + "</th>"; }).join("") + "</tr></thead><tbody>";
        html += b.rows.map(function (r) {
          return "<tr" + (r.cls ? ' class="' + r.cls + '"' : "") + ">" +
            (Array.isArray(r) ? r : r.cells).map(function (cell, i) {
              if (typeof cell === "object" && cell !== null) {
                return "<td" + (cell.cls ? ' class="' + cell.cls + '"' : "") + ">" + cell.t + "</td>";
              }
              return "<td" + (i === 0 ? ' class="cls"' : "") + ">" + cell + "</td>";
            }).join("") + "</tr>";
        }).join("");
        html += "</tbody></table></div>";
        if (b.note) html += '<p class="memo-note">' + b.note + "</p>";
      } else if (b.type === "formula") {
        if (b.title) html += "<h4 style=\"margin:18px 0 6px;font-size:14px\">" + b.title + "</h4>";
        html += '<div class="formula">' + esc(b.text) + "</div>";
      } else if (b.type === "cards") {
        html += '<div class="memo-grid2">' + b.items.map(function (it) {
          return '<div class="memo-card"><h4>' + it.title + '</h4><ul class="tight">' +
            it.list.map(function (li) { return "<li>" + li + "</li>"; }).join("") + "</ul></div>";
        }).join("") + "</div>";
      } else if (b.type === "html") {
        html += b.html;
      }
    });
    return html;
  }

  /* ---------------------------------------------------------------- 이벤트 */
  document.addEventListener("click", function (ev) {
    var el = ev.target.closest ? ev.target.closest("[data-act]") : null;
    if (!el) return;
    var act = el.getAttribute("data-act");

    switch (act) {
      case "cert": setCert(el.getAttribute("data-cert")); return;
      case "tabs-scroll": tabsScroll(Number(el.getAttribute("data-dir")) || 1); return;
      case "nav": go(el.getAttribute("data-view")); return;

      case "start-round": startRound(el.getAttribute("data-round")); return;
      case "mock-start": startMock(el.getAttribute("data-mode")); return;
      case "mock-wrong": startWrongExam(); return;
      case "retry-round": {
        var rid = S.result && S.result.exam ? S.result.exam.qs[0].rid : null;
        if (rid) startRound(rid); else go("rounds");
        return;
      }
      case "solve-wrong-list": {
        var list = (S.result && S.result.wrongList) ? S.result.wrongList.slice() : null;
        if (!list) {
          var w = wrongOf(S.cert);
          list = Object.keys(w).map(function (q) { return findQ(S.cert, q); }).filter(Boolean);
        }
        if (!list.length) { toast("다시 풀 문항이 없습니다."); return; }
        S.practice = { started: false };
        startPractice(shuffle(list), "틀린 문항 다시 풀기");
        return;
      }

      case "exam-pick": pickAnswer(Number(el.getAttribute("data-c"))); return;
      case "exam-prev": if (S.exam.idx > 0) { S.exam.idx--; renderExam(); } return;
      case "exam-next": if (S.exam.idx < S.exam.qs.length - 1) { S.exam.idx++; renderExam(); } return;
      case "exam-jump": S.exam.idx = Number(el.getAttribute("data-i")); renderExam(); closeOmr(); return;
      case "exam-flag": S.exam.flags[S.exam.idx] = !S.exam.flags[S.exam.idx]; renderExam(); return;
      case "exam-clear": delete S.exam.answers[S.exam.idx]; renderExam(); return;
      case "exam-submit": submitExam(false); return;
      case "omr-open": openOmr(); return;
      case "omr-close": closeOmr(); return;

      case "review-toggle": toggleReview(Number(el.getAttribute("data-i"))); return;
      case "review-all": {
        var items = $$(".review-item");
        var anyClosed = items.some(function (it) { return it.classList.contains("collapsed"); });
        items.forEach(function (it) {
          it.classList.toggle("collapsed", !anyClosed);
          var btn = $(".review-toggle", it);
          if (btn) btn.textContent = anyClosed ? "해설 접기" : "해설 보기";
        });
        el.textContent = anyClosed ? "해설 모두 접기" : "해설 모두 펼치기";
        return;
      }

      case "p-filter": {
        var g = el.getAttribute("data-group"), v = el.getAttribute("data-value");
        $$('[data-act="p-filter"][data-group="' + g + '"]').forEach(function (b) { b.classList.remove("on"); });
        el.classList.add("on");
        S.practice.filter[g] = v;
        if (g === "round") {
          S.practice.filter.subj = "all";
          var chips = document.getElementById("pSubjChips");
          if (chips) chips.innerHTML = practiceSubjChipsHTML();
        }
        updatePCount();
        return;
      }
      case "p-start": {
        var lst = practiceList();
        if (!lst.length) { toast("조건에 맞는 문항이 없습니다."); return; }
        startPractice(lst, "연습");
        return;
      }
      case "p-pick": {
        var p = S.practice;
        if (p.revealed[p.idx]) return;
        p.picked[p.idx] = Number(el.getAttribute("data-c"));
        p.revealed[p.idx] = true;
        p.solved++;
        var q = p.list[p.idx];
        if (p.picked[p.idx] === q.a - 1) p.correct++;
        else addWrong(S.cert, q.qid);
        renderPracticeCard();
        return;
      }
      case "p-next": {
        var pp = S.practice;
        if (!pp.revealed[pp.idx]) { toast("보기를 먼저 선택하세요."); return; }
        if (pp.idx < pp.list.length - 1) { pp.idx++; renderPracticeCard(); }
        else { S.view = "practice"; renderPracticeDone(); }
        return;
      }
      case "p-prev": if (S.practice.idx > 0) { S.practice.idx--; renderPracticeCard(); } return;
      case "p-exit": S.practice = null; renderPractice(); return;
      case "p-restart": {
        var old = S.practice;
        startPractice(old.list.slice(), old.title);
        return;
      }

      case "wrong-open": {
        var qq = findQ(S.cert, el.getAttribute("data-qid"));
        if (qq) { S.practice = { started: false }; startPractice([qq], "오답 문항"); }
        return;
      }
      case "wrong-del": delWrong(S.cert, el.getAttribute("data-qid")); renderWrong(CERT[S.cert]); return;
      case "wrong-clear":
        modal({
          title: "오답노트를 모두 삭제할까요?", body: esc(CERT[S.cert].name) + "의 오답 기록 " + wrongCount(S.cert) + "개가 지워집니다. 되돌릴 수 없습니다.",
          ok: "모두 삭제", danger: true,
          onOk: function () { clearWrong(S.cert); renderWrong(CERT[S.cert]); toast("오답노트를 비웠습니다."); }
        });
        return;

      case "memo-tab": {
        var i = Number(el.getAttribute("data-i"));
        S.memo[S.cert] = i;
        renderMemo(CERT[S.cert]);
        return;
      }

      /* ---------------- 실기 ---------------- */
      case "s-start": startSilgi(el.getAttribute("data-cat") || "all"); return;
      case "s-round": startSilgiRound(el.getAttribute("data-round")); return;
      case "s-random": startSilgi("all", null, Number(el.getAttribute("data-n")) || 20); return;
      case "s-reveal": {
        var ta = document.getElementById("silgiInput");
        if (ta) S.silgi.text = ta.value;
        S.silgi.revealed = true;
        render();
        return;
      }
      case "s-hide": S.silgi.revealed = false; S.silgi.text = ""; render(); return;
      case "s-grade": silgiGrade(el.getAttribute("data-g")); return;
      case "s-next": {
        var sg = S.silgi;
        if (!sg) return;
        if (!sg.results[sg.index]) { toast("채점 버튼을 선택하세요."); return; }
        sg.index++;
        sg.revealed = false;
        sg.text = "";
        if (sg.index >= sg.queue.length) { S.view = "s-result"; }
        render();
        return;
      }
      case "s-prev": {
        var sp = S.silgi;
        if (sp && sp.index > 0) { sp.index--; sp.revealed = false; sp.text = ""; render(); }
        return;
      }
      case "s-home": S.silgi = null; S.silgiResult = null; go("silgi"); return;
      case "s-notes": go("s-notes"); return;
      case "s-solve": {
        var si = silgiItem(S.cert, el.getAttribute("data-id"));
        if (si) startSilgi("one", [si]);
        return;
      }
      case "s-remove": delSilgi(S.cert, el.getAttribute("data-id")); renderSilgiNotes(CERT[S.cert]); return;
      case "s-retry-wrong": {
        var wl = silgiWrongOf(S.cert).map(function (w) { return silgiItem(S.cert, w.id); }).filter(Boolean);
        if (!wl.length) { toast("다시 풀 문항이 없습니다."); return; }
        startSilgi("wrong", shuffle(wl));
        return;
      }
      case "s-clear":
        modal({
          title: "실기 오답노트를 모두 삭제할까요?",
          body: esc(CERT[S.cert].name) + " 실기 오답 기록 " + silgiWrongOf(S.cert).length + "개가 지워집니다. 되돌릴 수 없습니다.",
          ok: "모두 삭제", danger: true,
          onOk: function () { clearSilgi(S.cert); renderSilgiNotes(CERT[S.cert]); toast("실기 오답노트를 비웠습니다."); }
        });
        return;
      case "modal-close": closeModal(); return;
      case "noop": return;
    }
  });

  function toggleReview(i) {
    var it = document.getElementById("rev" + i);
    if (!it) return;
    var collapsed = it.classList.toggle("collapsed");
    var btn = $(".review-toggle", it);
    if (btn) btn.textContent = collapsed ? "해설 보기" : "해설 접기";
  }
  function openOmr() {
    var p = document.getElementById("omrPanel"), b = $(".omr-backdrop");
    if (p) p.classList.add("open");
    if (b) b.classList.add("show");
  }
  function closeOmr() {
    var p = document.getElementById("omrPanel"), b = $(".omr-backdrop");
    if (p) p.classList.remove("open");
    if (b) b.classList.remove("show");
  }

  document.addEventListener("keydown", function (ev) {
    if (!S.exam || S.exam.done) return;
    if (ev.target && /INPUT|TEXTAREA/.test(ev.target.tagName)) return;
    if (ev.key === "ArrowRight") { if (S.exam.idx < S.exam.qs.length - 1) { S.exam.idx++; renderExam(); } }
    else if (ev.key === "ArrowLeft") { if (S.exam.idx > 0) { S.exam.idx--; renderExam(); } }
    else if (/^[1-4]$/.test(ev.key)) { pickAnswer(Number(ev.key) - 1); }
  });

  /* ---------------------------------------------------------------- 시작 */
  /* 이미지가 다 그려지면 스켈레톤을 끈다 */
  document.addEventListener("load", function (ev) {
    var t = ev.target;
    if (t && t.tagName === "IMG" && t.parentNode && t.parentNode.classList && t.parentNode.classList.contains("img-frame")) {
      t.parentNode.classList.add("loaded");
    }
  }, true);

  document.getElementById("brandBtn").addEventListener("click", function () { go("home"); });
  document.getElementById("homeBtn").addEventListener("click", function () { go("home"); });

  /* 상단 탭을 종목 카드와 같은 순서로 맞춘다 */
  (function () {
    var el = tabBar();
    if (!el) return;
    CERT_ORDER.forEach(function (k) {
      var b = el.querySelector('[data-cert="' + k + '"]');
      if (b) el.appendChild(b);
    });
    el.addEventListener("scroll", updateTabNav, { passive: true });
    window.addEventListener("resize", updateTabNav);
  })();

  var saved = store(LS_CERT);
  S.cert = CERT[saved] ? saved : "jy";
  render();
  setTimeout(updateTabNav, 120);
})();
