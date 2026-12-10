import {useLocale, useSetLocale} from "../context/LocaleContext";

export default function LocaleSelect() {
  const locale = useLocale();
  const setLocale = useSetLocale();
  return (
    <select name="" id="" value={locale} onChange={(e) => setLocale(e.target.value)}>
      <option value="ko">한국어</option>
      <option value="en">English</option>
    </select>
  );
}
