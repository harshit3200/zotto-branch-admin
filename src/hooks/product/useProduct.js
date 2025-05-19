import { useState } from "react";
import useFetch from "../useFetch";
import { useRecoilState } from "recoil";
import conf from "../../config/index";
import { toast } from "react-toastify";
import {
  productsAtom,
  productDetailsAtom,
} from "../../state/productState/productState";

export const useProduct = () => {
  const [fetchData] = useFetch();
  const [loading, setLoading] = useState(false);
  const [allProducts, setAllProducts] = useRecoilState(productsAtom);
  const [productDetails, setProductDetails] =
    useRecoilState(productDetailsAtom);

  const fetchAllProducts = async (limit,page,search,sortBy,sortOrder) => {
    setProductDetails(null);
     setLoading(true);
    try {
      const params = new URLSearchParams({
        limit: limit,
        page: page,
        search: search,
        sortBy: sortBy,
        sortOrder: sortOrder,
      });
      const res = await fetchData({
        method: "GET",
        url: `${conf.apiBaseUrl}branchAdminProduct/getAllProducts?${params}`,
      });
      if (res) {
        setAllProducts(res);
        setLoading(false);
      }
    } catch (error) {
      console.error("Error fetching products:", error);
      setLoading(false);
    }
  };

  const fetchProductById = async (id) => {
    setLoading(true);
    try {
      const res = await fetchData({
        method: "GET",
        url: `${conf.apiBaseUrl}branchAdminProduct/getProductById/${id}`,
      });
      if (res) {
        setProductDetails(res?.product);
      }
    } catch (error) {
      console.error("Error fetching product by ID:", error);
    } finally {
      setLoading(false);
    }
  };

  return {
    fetchAllProducts,
    fetchProductById,
    loading,
    allProducts,
    productDetails,
};
};
export default useProduct;
