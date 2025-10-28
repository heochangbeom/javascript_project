// DOM API
// 1) 태그를 처리하는 영역
/* 
-- 메소드 관계를 기반으로 검색가능함.  태그를 검색해야될 때
        document.querySelector() 선택자 css의 selector
        document.querySelectorAll() 리턴값이 배열임. 배열을 처리하는 걸 고려해야함`

-- 관계 관련 속성
부모: parentElement
자식: children(자식 여러명을 한꺼뻔에 배열로 받음), firstElementChild, lastElementChild
형제: previousElementSibling(내 위의 형제), nextElementSibling(내 다음 형제)
        document.getElementtById() 
        document.getElementsByTagName()
        document.getElementsByClassName()
*/
// 2) Event를 처리하는 영역
/* 
-1) 이벤트 버블링?  돔은 트리라서 li에서 이벤트 발생하면 위로 올라감. 이벤트가 겹쳐짐. 테이블 태그자체만을 클릭할 수 없음. 테이블이 가지고 있는 바디랑 헤더가 올라옴. 세이블도 자기도 이벤트를 발생
-2) document.addEventList('이벤트명', 이벤트 핸들러) 등록한 이벤트를 뺌. 동작이 안되게 제어 리무브이벤트리스너.
-3) 이벤트 객체.  뷰에서 안 썼던 거임.
부가적인 옵션? 수식어 A태그가 버튼으로 동작? GET방식으로 밖에 접근이 안됨. 우선 스탑을 걸어야됨.

1. target   : 실제 이벤트가 발생한 태그(고정값)
2. currentTarget : 이벤트가 전파된 태그(유동값)
3*. preventDefault() 스탑을 거는거. 서브밋삭제 안됨 설계상에 등록된거는 안됨. 일시정지를 시킴. 폼태그?
4*. stopPropagation() 전파하는 거를 스탑으로 막는거임.

아작스랑 폼태그를 상극임.
아작스는 새로고침없이 데이터만 받는 거임.
폼태그는 기본적으로 자신이 가지고 있는 입력정보를 한꺼번에 가져옴.
서브밋을 줄이고 아작스에서 넘긴 데이터를 폼태그에 넣고 기능을 함.
폼태그를 하면 새로고침됨. 폼태그는 기본적으로 페이지를 전담. 페이지데이터 폼태그를 쓰면 

이벤트 버블링?

부가적인 옵션? 수식어
함수 종류. 
일반
콜백
화살표
내장
생성자
즉시 실행
이벤트가 발생할 때만 동작
이벤트 매개변수로 이벤트객체를 가짐
 */
