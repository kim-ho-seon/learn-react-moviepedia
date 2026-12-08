import { useState } from "react";
import ReviewList from "./components/ReviewList";
import mockItems from './mock.json';
import Modal from './components/Modal';
function App() {
  const [items,setItems] = useState(mockItems)
  const [order, setOrder] = useState('createdAt');
  const [isCreateReviewOpen, setIsCreateReviewOpen]=useState(false)
  const sortedItems = items.sort((a,b)=>b[order]-a[order]);

  const handleDelete=(id)=>{
    const nextItems = items.filter((item)=>item.id !== id)
    setItems(nextItems)
  }

  return (
    
    <>
      <div>
        <button onClick={()=>setOrder('createdAt')}>최신순</button>
        <button onClick={()=>setOrder('rating')}>베스트순</button>
        <button onClick={()=>setIsCreateReviewOpen(true)}>추가하기</button>
        <Modal isOpen={isCreateReviewOpen} onClose={()=>setIsCreateReviewOpen(false)}>생성모달</Modal>
      </div>
      <ReviewList items={sortedItems} onDelete={handleDelete}/>
    </>
  )
}

export default App
