import {useCallback, useEffect, useState} from "react";
import ReviewList from "./components/ReviewList";
import Modal from "./components/Modal";
import Button from "./components/Button";
import ReviewForm from "./components/ReviewForm";
import Layout from "./components/Layout";
import styles from "./App.module.css";
import useTranslate from "./hooks/useTranslate";
import axios from "./utils/axios";

const LIMIT = 10;

function App() {
  const t = useTranslate();
  const [items, setItems] = useState([]);
  const [order, setOrder] = useState("createdAt");
  const [isCreateReviewOpen, setIsCreateReviewOpen] = useState(false);
  const [hasNext, setHasNext] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  // const sortedItems = items.sort((a, b) => b[order] - a[order]);

  const handleLoad = useCallback(async (orderParams) => {
    const response = await axios.get("/film-reviews", {
      params: {
        order: orderParams,
        limit: LIMIT,
      },
    });
    const {reviews, paging} = response.data;
    setItems(reviews);
    setHasNext(paging.hasNext);
  }, []);

  const handleLoadMore = async () => {
    let data = null;
    setIsLoading(true);
    setError(null);
    try {
      const response = await axios.get("/film-reviews", {
        params: {
          order,
          offset: items.length,
          limit: LIMIT,
        },
      });
      data = response.data;
    } catch (err) {
      console.error(err);
      setError(err);
    } finally {
      setIsLoading(false);
    }
    if (!data) return;
    const {reviews, paging} = data;
    setItems((prevItems) => [...prevItems, ...reviews]);
    setHasNext(paging.hasNext);
  };

  const handleCreate = async (data) => {
    // const now = new Date();
    // const newItem = {
    //   id: items.length + 1,
    //   ...data,
    //   createdAt: now.valueOf(),
    //   updatedAt: now.valueOf(),
    // };
    const response = await axios.post("/film-reviews", data);
    const {review} = response.data;
    setItems((prevItems) => [review, ...prevItems]);
    setIsCreateReviewOpen(false);
  };

  const handleUpdate = async (id, data) => {
    const response = await axios.patch(`/film-reviews/${id}`, data);
    const {review} = response.data;
    setItems((prevItems) => {
      const index = prevItems.findIndex((item) => item.id === id);
      return [...prevItems.slice(0, index), review, ...prevItems.slice(index + 1)];
    });

    // const now = new Date();
    // const newItem = {
    //   ...items[index],
    //   ...data,
    //   updatedAt: now.valueOf(),
    // };
  };

  const handleDelete = async (id) => {
    await axios.delete(`/film-reviews/${id}`);
    setItems((prevItems) => prevItems.filter((item) => item.id !== id));
  };

  useEffect(() => {
    handleLoad(order);
  }, [order, handleLoad]);

  return (
    <Layout>
      <div className={styles.buttons}>
        <div>
          <Button className={styles.orderButton} variant={order === "createdAt" ? "primary" : "ghost"} onClick={() => setOrder("createdAt")}>
            {t("sort by latest")}
          </Button>
          <Button className={styles.orderButton} variant={order === "rating" ? "primary" : "ghost"} onClick={() => setOrder("rating")}>
            {t("sort by best")}
          </Button>
        </div>
        <Button className={styles.createButton} onClick={() => setIsCreateReviewOpen(true)}>
          {t("create button")}
        </Button>
        <Modal isOpen={isCreateReviewOpen} onClose={() => setIsCreateReviewOpen(false)}>
          <h2 className={styles.modalTitle}>{t("create review title")}</h2>
          <ReviewForm onSubmit={handleCreate} />
        </Modal>
      </div>
      <ReviewList items={items} onUpdate={handleUpdate} onDelete={handleDelete} />
      {hasNext && (
        <Button disabled={isLoading} onClick={handleLoadMore}>
          더 불러오기
        </Button>
      )}
      {error && <div>오류가 발생했습니다.</div>}
    </Layout>
  );
}

export default App;
