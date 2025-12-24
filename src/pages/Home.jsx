import { useState } from "react";
import {
  useGetProductsQuery,
  useAddProductMutation,
  useUpdateProductMutation,
  useDeleteProductMutation,
} from "@/services/product";
import ProductModal from "@/components/ProductModal";

function Home() {
  const [page, setPage] = useState(1);
  const [open, setOpen] = useState(false);
  const [editProduct, setEditProduct] = useState(null);

  const { data, isLoading, isError, isFetching, error } = useGetProductsQuery({ page });
  const [addProduct, {isLoading: isAdding}] = useAddProductMutation();
  const [updateProduct, {isLoading: isUpdating}] = useUpdateProductMutation();
  const [deleteProduct] = useDeleteProductMutation();

  const products = data?.items || [];
  const pagination = data?.pagination;
  
  async function handleSubmit(form) {
    try {
      if(editProduct) {
        await updateProduct({
          id: editProduct.id,
          ...form,
        }).unwrap();
        alert("Cập nhật sản phẩm thành công!")
      } else {
        await addProduct(form).unwrap();
        alert("Thêm mới sản phẩm thành công!")
      }
      setOpen(false);
      setEditProduct(null)
    } catch (error) {
      console.error("Submit error:", error);
      alert("Có lỗi xảy ra, vui lòng thử lại sau!")
    }
  }    
  async function handleDelete(id) {
    if(!confirm("Bạn có chắc chắn muốn xóa sản phẩm này?")) return;
    try {
      await deleteProduct(id).unwrap();
        alert("Xóa sản phẩm thành công!");
    } catch (error) {
        console.error("Delete error:", error);
        alert("Xóa sản phẩm thất bại!");
    }
  }
  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="flex justify-between mb-6">
        <h1 className="text-3xl font-bold">Products</h1>
        <button
          onClick={() => {
            setEditProduct(null);
            setOpen(true);
          }}
          className="bg-emerald-500 text-white px-4 py-2 rounded-lg font-semibold cursor-pointer"
        >
          Thêm sản phẩm
        </button>
      </div>

      {(isLoading || isFetching) && (  
        <div className="flex justify-center items-center space-y-3 py-10">
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-gray-600"></div>
            <span className="ml-3 text-gray-600 font-bold text-2xl">Đang tải sản phẩm...</span>
        </div>)}
      
      {isError &&(
        <div className="rounded-lg bg-red-50 border border-red-200 p-4 text-red-600 text-center">
          <p className="font-semibold mb-2 text-2xl"> Không thể tải danh sách sản phẩm</p>
          <p className="text-lg"> 
            {error?.data?.message ||"Vui lòng thử lại sau!"}
          </p>
        </div>
      )}

      {!isLoading && !isError &&(
        <>
          <div className="grid grid-cols-3 gap-6">
            {products.map((p) => (
              <div key={p.id} className="border rounded-lg p-4 flex flex-col justify-between gap-2">
                <img
                  src={p.thumbnail}
                  className="h-40 w-full object-cover"
                />
                <h2 className="font-bold text-xl text-gray-700">{p.title}</h2>
                <p className="font-semibold text-lg text-emerald-600">{p.price}$</p>
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      setEditProduct(p);
                      setOpen(true);
                    }}
                    className="text-white bg-emerald-500 py-2 px-3 font-semibold rounded-md cursor-pointer"
                  >
                    Sửa
                  </button>
                  <button   
                    onClick={()=>handleDelete(p.id)}
                    className="text-gray-700 bg-gray-200 py-2 px-3 font-semibold rounded-md cursor-pointer"
                  >
                    Xóa
                  </button>
                </div>
              </div>
            ))}
          </div>  

          {/* Pagination */}
          {pagination?.last_page > 1 && (
            <div className="flex gap-3 justify-center mt-6">
              {Array.from({ length: pagination?.last_page || 1 }).map(
                (_, i) => (
                  <button
                    key={i}
                    onClick={() => setPage(i + 1)}
                    className={` cursor-pointer px-3 py-1 border rounded-md ${
                      page === i + 1 && "bg-emerald-500 text-white"
                    }`}
                  >
                    {i + 1}
                  </button>
                )
              )}
            </div>
          )}
        </>
      )}

      <ProductModal
        open={open}
        initialData={editProduct}
        onClose={() => {
          if(!isAdding && !isUpdating) {
            setOpen(false);
            setEditProduct(null);
          }
        }}
        onSubmit={handleSubmit}
        isSubmitting = {isAdding || isUpdating}
      />
    </div>
  );
}

export default Home;
