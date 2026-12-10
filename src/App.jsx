import {useState} from "react";
import ReviewList from "./components/ReviewList";
import mockItems from "./mock.json";
import Modal from "./components/Modal";
import Button from "./components/Button";
import ReviewForm from "./components/ReviewForm";
import Layout from "./components/Layout";
import styles from "./App.module.css";
import LocaleContext from "./context/LocaleContext";

function App() {
  const [items, setItems] = useState(mockItems);
  const [order, setOrder] = useState("createdAt");
  const [isCreateReviewOpen, setIsCreateReviewOpen] = useState(false);
  const [locale, setLocale] = useState("ko");
  const sortedItems = items.sort((a, b) => b[order] - a[order]);
  const handleCreate = (data) => {
    const now = new Date();
    const newItem = {
      id: items.length + 1,
      ...data,
      createdAt: now.valueOf(),
      updatedAt: now.valueOf(),
    };
    setItems((prevItems) => [newItem, ...prevItems]);
    setIsCreateReviewOpen(false);
  };
  const handleUpdate = (id, data) => {
    const index = items.findIndex((item) => item.id === id);
    const now = new Date();
    const newItem = {
      ...items[index],
      ...data,
      updatedAt: now.valueOf(),
    };
    const newItems = [...items.slice(0, index), newItem, ...items.slice(index + 1)];
    setItems(newItems);
  };
  const handleDelete = (id) => {
    const nextItems = items.filter((item) => item.id !== id);
    setItems(nextItems);
  };

  return (
    <LocaleContext.Provider value={locale}>
      <Layout locale={locale} onLocaleChange={setLocale}>
        <div className={styles.buttons}>
          <div>
            <Button className={styles.orderButton} variant={order === "createdAt" ? "primary" : "ghost"} onClick={() => setOrder("createdAt")}>
              최신순
            </Button>
            <Button className={styles.orderButton} variant={order === "rating" ? "primary" : "ghost"} onClick={() => setOrder("rating")}>
              베스트순
            </Button>
          </div>
          <Button className={styles.createButton} onClick={() => setIsCreateReviewOpen(true)}>
            추가하기
          </Button>
          <Modal isOpen={isCreateReviewOpen} onClose={() => setIsCreateReviewOpen(false)}>
            <h2 className={styles.modalTitle}>리뷰 생성</h2>
            <ReviewForm onSubmit={handleCreate} />
          </Modal>
        </div>
        <ReviewList items={sortedItems} onUpdate={handleUpdate} onDelete={handleDelete} />
      </Layout>
    </LocaleContext.Provider>
  );
}

export default App;
