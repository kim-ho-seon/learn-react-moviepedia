import {useLocale} from "../context/LocaleContext";

const dict = {
  ko: {
    // 버튼
    "confirm button": "확인",
    "cancel button": "취소",
    "edit button": "수정",
    "delete button": "삭제",
    "create button": "추가하기",
    "load more": "더보기",
    "submit button": "작성완료",

    // 정렬
    "sort by latest": "최신순",
    "sort by best": "베스트순",

    // 모달 title
    "edit review title": "리뷰 수정",
    "create review title": "리뷰 생성",

    // 입력 필드 placeholder
    "review title placeholder": "제목을 입력해 주세요",
    "review rating placeholder": "별점을 입력해 주세요",
    "review content placeholder": "내용을 입력해 주세요",

    // 언어 선택
    language: "한국어",

    // footer
    "terms of service": "서비스 이용약관",
    "privacy policy": "개인정보 처리방침",
  },
  en: {
    // Button
    "confirm button": "OK",
    "cancel button": "Cancel",
    "edit button": "Edit",
    "delete button": "Delete",
    "create button": "Create",
    "load more": "Load More",
    "submit button": "Submit",

    // Sorting
    "sort by latest": "Latest",
    "sort by best": "Best",

    // Modal title
    "edit review title": "Edit review",
    "create review title": "Create review",

    // Input field placeholder
    "review title placeholder": "Enter title",
    "review rating placeholder": "Select rating",
    "review content placeholder": "Enter content",

    // Language selection
    language: "English",

    // Footer
    "terms of service": "Terms of Service",
    "privacy policy": "Privacy Policy",
  },
};
export default function useTranslate() {
  const locale = useLocale();
  const translate = (key) => dict[locale][key] || "";
  return translate;
}
