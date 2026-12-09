import ReviewListItem from "./ReviewListItem"

export default function ReviewList({ items, onUpdate, onDelete}) {
  return (
    <>
      <ul>{items.map((item)=>(
        <li key={item.id}>
          <ReviewListItem item={item} onUpdate={onUpdate} onDelete={onDelete}  />
        </li>
      ))}</ul>
    </>
  )
}


