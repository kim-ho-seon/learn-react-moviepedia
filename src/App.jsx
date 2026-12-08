import { useState } from "react";
import ReviewList from "./components/ReviewList";
import items from './mock.json';
function App() {
  const [order, setOrder] = useState('createdAt');
  const sortedItems = items.sort((a,b)=>b[order]-a[order]);

  return (
    
    <>
      <div>
        <button onClick={()=>setOrder('createdAt')}>최신순</button>
        <button onClick={()=>setOrder('rating')}>베스트순</button>
      </div>
      <ReviewList items={sortedItems} />
    </>
  )
}

export default App
