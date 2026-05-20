import cartModalImage from "@/ui/img/cart-modal-img.jpg";
import { motion } from "framer-motion";
import { ReactComponent as DeleteIcon } from "@/ui/svg/icon-delete.svg";
import { ReactComponent as MinusIcon } from "@/ui/svg/icon-minus.svg";
import { ReactComponent as PlusIcon } from "@/ui/svg/icon-plus.svg";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  addProduct,
  removeAllProduct,
  removeProduct,
  removeProductImmediately,
} from "@/store/cart/cart-slice";
import { selectCart } from "@/store/cart/cart-selectors";

export function ModalCart({ onClose }) {
  const cart = useSelector(selectCart);
  const dispatch = useDispatch();

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * (item.quantity || 1),
    0,
  );

  return (
    <div
      onClick={onClose}
      className="z-20 fixed top-0 right-0 bottom-0 left-0 bg-black bg-opacity-30 overflow-y-auto overflow-hidden"
    >
      <motion.div
        initial={{ translateX: "100%" }}
        animate={{ translateX: "0%" }}
        exit={{ translateX: "100%" }}
        transition={{ duration: 0.2 }}
        onClick={(e) => e.stopPropagation()}
        className={`bg-white z-10 min-h-screen overflow-y-auto w-[477px] flex flex-col transition-all duration-500 absolute bottom-0 right-0 top-0 ml-auto max-md:w-[90%] modal-cart__wrapper ${
          !cart.length ? "justify-between" : ""
        }`}
      >
        {cart.length ? (
          <>
            <div className="sticky top-0 left-0 right-0 px-6 pt-6 pb-8 bg-white z-10 flex flex-col modal-cart__close-btn-wrapper">
              <button
                className="text-3xl font-thin text-black absolute top-3 right-10 modal-cart__close-btn"
                onClick={onClose}
              >
                &times;
              </button>
            </div>
            <div className="px-6 max-md:px-4">
              <h2 className="text-2xl font-bold mb-4 modal-cart__title">
                Your Cart
              </h2>
              <div className="flex flex-col gap-4 pb-5">
                {cart.map((item, index) => {
                  const { title, image, price, category, quantity = 1 } = item;

                  return (
                    <div
                      className="grid grid-cols-[122px,1fr] gap-4 modal-cart__product-info"
                      key={index}
                    >
                      <div className="w-[122px] h-[150px] modal-cart__img-wrapper">
                        <motion.img
                          initial={{ filter: "blur(20px)" }}
                          animate={{ filter: "blur(0px)" }}
                          transition={{ duration: 1 }}
                          src={image}
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <div className="flex flex-col justify-between">
                        <div className="flex justify-between w-full items-start">
                          <div className="max-w-72">
                            <div className="text-sm line-clamp-4 modal-cart__product-title">
                              {title}
                            </div>
                            <div className="text-xs text-zinc-500 line-clamp-3 modal-cart__category">
                              {category}
                            </div>
                          </div>
                          <button
                            onClick={() => {
                              dispatch(removeProductImmediately(item.id));
                            }}
                            className="px-1 py-2 cursor-pointer hover:text-red-700"
                          >
                            <DeleteIcon />
                          </button>
                        </div>
                        <div className="flex justify-between items-end overflow-hidden">
                          <div className="text-xs modal-cart__price">
                            ${price}
                          </div>
                          <div className="flex items-center justify-between border w-24 max-md:w-[90px]">
                            <button
                              className="border-b-gray-300 border border-transparent hover:bg-gray-100 hover:border hover:border-black w-7 h-8 relative"
                              onClick={() => {
                                dispatch(removeProduct(item.id));
                              }}
                            >
                              <MinusIcon className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 top-1/2" />
                            </button>
                            <div className="text-xs">{quantity}</div>
                            <button
                              className="border-b-gray-300 border border-transparent hover:border hover:bg-gray-100 hover:border-black w-7 h-8 relative"
                              onClick={() => {
                                dispatch(addProduct(item));
                              }}
                            >
                              <PlusIcon className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 top-1/2" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
                <button
                  className="py-2 bg-black text-white"
                  onClick={() => {
                    dispatch(removeAllProduct());
                  }}
                >
                  Delete all products
                </button>
              </div>
            </div>
            <div className="sticky mt-auto bottom-0 left-0 right-0 p-6 bg-gray-100 z-10">
              <div className="flex justify-between w-full mb-6">
                <div>
                  <div className="text-base font-bold">
                    Subtotal
                    <span className="text-sm font-normal">
                      {" "}
                      ({cart.length} Items)
                    </span>
                  </div>
                  <div className="text-xs">Price includes duties and VAT</div>
                </div>
                <div className="text-base">${totalPrice.toFixed(2)}</div>
              </div>
              <Link
                to={""}
                className="bg-neutral-800 text-white block text-center py-[14px] hover:bg-black mb-4 text-sm uppercase font-medium"
              >
                Continue to Checkout
              </Link>
              <div className="text-xs text-center">
                Psst, get it now before it sells out.
              </div>
            </div>
          </>
        ) : (
          <>
            <button
              className="absolute top-3 right-10 max-md:right-5 text-3xl font-thin text-black"
              onClick={onClose}
            >
              &times;
            </button>
            <div className="mt-10 pl-10 max-md:mt-20">
              <div className="text-2xl w-72 mb-14 max-md:text-lg max-md:mb-10">
                Your cart is empty. <br /> Not sure where to start?
              </div>
              <motion.div
                initial={{ translateY: "100%", opacity: 0 }}
                animate={{ translateY: "0%", opacity: 1 }}
                exit={{ translateY: "0%", opacity: 1 }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                onClick={onClose}
              >
                Shop Best Sellers
              </motion.div>
            </div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 1 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="h-[60vh]"
            >
              <img
                src={cartModalImage}
                className="w-full h-full object-cover object-top"
              />
            </motion.div>
          </>
        )}
      </motion.div>
    </div>
  );
}
