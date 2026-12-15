import {useEffect, useRef} from "react";
import Button from "./Button";
import Input from "./Input";
import Textarea from "./Textarea";
import Select from "./Select";
import styles from "./ReviewForm.module.css";
import useTranslate from "./../hooks/useTranslate";
import FileInput from "./FileInput";

export default function ReviewForm({
  review = {
    title: "",
    imgUrl: "",
    rating: "",
    content: "",
  },
  onSubmit,
}) {
  const t = useTranslate();
  const inputRef = useRef(null);

  //
  // const submit = (formData) => {
  //   const data = Object.fromEntries(formData.entries());
  //   onSubmit(data);
  // };

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);
  return (
    <form className={styles.form} action={onSubmit}>
      <FileInput name="imgFile" initialPreview={review.imgUrl} />
      <div className={styles.content}>
        <div className={styles.titleRating}>
          <Input type="text" name="title" defaultValue={review.title} placeholder={t("review title placeholder")} ref={inputRef} />
          <Select name="rating" defaultValue={review.rating} placeholder={t("review rating placeholder")}>
            <option value="1">★</option>
            <option value="2">★★</option>
            <option value="3">★★★</option>
            <option value="4">★★★★</option>
            <option value="5">★★★★★</option>
          </Select>
        </div>
        <Textarea className={styles.textarea} name="content" defaultValue={review.content} placeholder={t("review content placeholder")}></Textarea>
        <Button className={styles.button}>{t("submit button")}</Button>
      </div>
    </form>
  );
}
