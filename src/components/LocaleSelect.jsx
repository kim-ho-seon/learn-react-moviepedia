export default function LocaleSelect({value, onChange}) {
  return (
    <select name="" id="" value={value} onChange={(e) => onChange(e.target.value)}>
      <option value="ko">한국어</option>
      <option value="en">English</option>
    </select>
  );
}
