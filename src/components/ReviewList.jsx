import ReviewListItem from "./ReviewListItem"

export default function ReviewList({items,onDelete}) {
  return (
    <>
      <ul>{items.map((item)=>(
        <li key={item.id}>
          <ReviewListItem item={item} onDelete={onDelete}  />
        </li>
      ))}</ul>
    </>
  )
}


