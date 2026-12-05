import ReviewListItem from "./ReviewListItem"

export default function ReviewList({items}) {
  return (
    <>
      <ul>{items.map((item)=>(
        <li key={item.id}>
          <ReviewListItem item={item} />
        </li>
      ))}</ul>
    </>
  )
}


