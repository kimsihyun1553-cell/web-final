/* 페이지: 플러스원(pages/kimsihyun1553-cell/index.html)
   만든 사람: 김시현(kimsihyun1553-cell)
   맡은 기능: 영화 제목·키워드로 도서 검색(쓰는 API: 카카오 책 검색 API, KAKAO_BOOK_KEY)
   수업 밖 문법: 없음
   생성형 AI 사용 기록: 있음(코드 작성 보조) */

async function searchBooks(queryText) {
  const result = document.getElementById("result");
  const key = getKey("KAKAO_BOOK_KEY");
  if (key === "") {
    setState(result, "error", "이 폴더의 keys.js에 KAKAO_BOOK_KEY가 없습니다");
    return;
  }

  const trimmed = queryText.trim();
  if (trimmed === "") {
    setState(result, "empty", "검색어를 입력해 주세요.");
    return;
  }

  setState(result, "loading", "도서 정보를 불러오는 중입니다.");
  try {
    const url = "https://dapi.kakao.com/v3/search/book?size=8&query=" + encodeURIComponent(trimmed);
    const response = await fetch(url, {
      headers: { Authorization: "KakaoAK " + key }
    });
    if (!response.ok) {
      throw new Error("HTTP " + response.status);
    }
    const data = await response.json();
    const docs = Array.isArray(data.documents) ? data.documents : [];

    if (docs.length === 0) {
      setState(result, "empty", "찾은 도서 결과가 없습니다.");
      return;
    }

    setState(result, "done", "");
    const itemsHtml = docs.map(function (book) {
      const title = escapeHTML(book.title || "제목 없음");
      const authors = escapeHTML((book.authors || []).join(", ") || "저자 미상");
      const publisher = escapeHTML(book.publisher || "출판사 미상");
      const thumbHtml = book.thumbnail
        ? '<img src="' + escapeHTML(book.thumbnail) + '" alt="' + title + ' 표지">'
        : "";
      return (
        '<article class="book-item">' +
          thumbHtml +
          '<div class="book-meta">' +
            '<h2>' + title + '</h2>' +
            '<p>' + authors + ' · ' + publisher + '</p>' +
          '</div>' +
        '</article>'
      );
    }).join("");

    result.innerHTML = '<div class="book-list">' + itemsHtml + '</div>';
  } catch (err) {
    setState(result, "error", "도서 정보를 불러오지 못했습니다(" + err.message + ")");
  }
}

const searchForm = document.getElementById("search-form");
const searchInput = document.getElementById("q");
if (searchForm && searchInput) {
  searchForm.addEventListener("submit", function (event) {
    event.preventDefault();
    searchBooks(searchInput.value);
  });
}

searchBooks("듄");
