import {useEffect, useState} from "react";
import placeholder from "../assets/placeholder.png";

export default function FileInput({name, initialPreview}) {
  const [file, setFile] = useState();
  const [preview, setPreview] = useState(initialPreview);

  const handleChange = (e) => {
    const nextFile = e.target.files[0];
    setFile(nextFile);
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
    <>
      <input type="file" name={name} onChange={handleChange} />
      <img src={preview || placeholder} alt="" />
    </>
  );
}
