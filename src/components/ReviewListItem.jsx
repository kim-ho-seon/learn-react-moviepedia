import { useState } from 'react'
import styles from './ReviewListItem.module.css'
import Modal from './Modal';
export default function ReviewListItem({item,onDelete}) {
  const [isEditModalOpen,setIsEditModalOpen] = useState(false)
  const dateString= (new Date(item.createdAt)).toLocaleDateString()
  return (
    <div className={styles.item}>
      <img className={styles.image} src={item.imgUrl} alt={item.title} />
      <div>
        <h1>{item.title}</h1>
        <p>{item.rating}</p>
        <p>{dateString}</p>
        <p>{item.content}</p>
        <button onClick={()=>setIsEditModalOpen(true)}>수정</button>
        <Modal isOpen={isEditModalOpen} onClose={()=>setIsEditModalOpen(false)}></Modal>
        <button onClick={()=>onDelete(item.id)}>삭제하기</button>
      </div>
    </div>
  )
}