import {useEffect, useRef, useState} from "react";
import styles from "./FileInput.module.css";
import placeholder from "../assets/placeholder.png";
import closeIcon from "../assets/close.svg";

export default function FileInput({name, initialPreview, className = ""}) {
  const [file, setFile] = useState();
  const [preview, setPreview] = useState(initialPreview);
  const inputRef = useRef();

  const handleChange = (e) => {
    const nextFile = e.target.files[0];
    setFile(nextFile);
  };

  const handleClear = () => {
    setFile(null);
    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  const handleClick = () => {
    if (inputRef.current) {
      inputRef.current.click();
    }
  };
  useEffect(() => {
    if (!file) {
      setPreview(initialPreview);
      return;
    }
    const objectUrl = URL.createObjectURL(file);
    setPreview(objectUrl);

    return () => {
      URL.revokeObjectURL(objectUrl);
    };
  }, [file, initialPreview]);

  return (
    <div className={`${styles.container} ${className}`}>
      <input type="file" name={name} onChange={handleChange} ref={inputRef} hidden />
      <img className={styles.preview} src={preview || placeholder} alt="" onClick={handleClick} />
      {file && (
        <button className={styles.clear} type="button" onClick={handleClear}>
          <img className={styles.icon} src={closeIcon} alt="clear" />
        </button>
      )}
    </div>
  );
}
