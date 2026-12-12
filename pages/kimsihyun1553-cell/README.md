# 영화 원작·관련 도서 찾기
- 한 줄 소개 : 영화 제목이나 키워드로 관련 도서·원작을 찾아주는 플러스원 페이지
- 만든 사람 : kimsihyun1553-cell

## 쓰는 API
| API 이름 | 제공기관 | 대표 요청 주소(키 자리는 KEY) | 키 이름 | 발급처와 승인 시간 |
|---|---|---|---|---|
| 카카오 책 검색 API | Kakao | https://dapi.kakao.com/v3/search/book?query=검색어 | KAKAO_BOOK_KEY | Kakao Developers (즉시 발급) |

## 가져가는 법(받는 사람이 할 일)
1. 이 PR의 Files changed를 확인하고 리뷰 코멘트를 남긴 뒤 Merge합니다.
2. 내 config.js의 PAGES에 한 줄을 더합니다:<br>{ id: "kimsihyun1553-cell", name: "영화 원작·관련 도서 찾기" },
3. 키는 이 폴더의 keys.js(만든 사람의 키)에 있어 따로 할 일이 없습니다.

## 출처
- API 제공기관: Kakao Developers 책 검색 API(무료 개발/교육용 이용)
