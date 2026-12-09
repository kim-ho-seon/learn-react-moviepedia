import { useEffect, useRef } from "react";

export default function CreateReviewForm ({onSubmit}){
  const inputRef = useRef(null)
  const submit =(formData)=>{
    const data = Object.fromEntries(formData.entries())
    // console.log(data)
    onSubmit(data)
  };

  useEffect(()=>{
    if(inputRef.current){
      inputRef.current.focus();
    }
  },[])
  return (
    <form action={submit}>
      <input type="text" name="title" placeholder="제목을 입력하세요." ref={inputRef}/>
      <select name="rating">
        <option value="1">★</option>
        <option value="2">★★</option>
        <option value="3">★★★</option>
        <option value="4">★★★★</option>
        <option value="5">★★★★★</option>
      </select>
      <textarea name="content" id="" placeholder="내용을 입력하세요."></textarea>
      <button>작성완료</button>
    </form>
  )
}