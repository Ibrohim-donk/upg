import React from 'react';
import instance from '../utilis/axios';
import { Link } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  Card,
  CardHeader,
  CardBody,
  CardFooter,
  Typography,
  Button,
} from "@material-tailwind/react";
import { PulseLoader } from 'react-spinners';
import { toast } from 'react-toastify';
import { CarouselDefault } from './Corusel';
import { FooterWithSocialLinks } from './Footer';

const Products = () => {
  const queryClient = useQueryClient();

  async function getProducts() {
    let res = await instance.get("/products");
    return res.data;
  }

  async function deleteProduct(id) {
    let res = await instance.delete(`/products/${id}`);
    return res.data;
  }

  const { isLoading, error, data } = useQuery({
    queryKey: ["getProducts"],
    queryFn: getProducts,
  });

  const deleteMutation = useMutation({
    mutationFn: deleteProduct,
    onSuccess: () => {
      toast.success("Product deleted!");
      queryClient.invalidateQueries(["getProducts"]);
    },
  });

  if (isLoading)
    return <PulseLoader color="#000000" size={10} />;

  if (error)
    return <h1>{error.message}</h1>;

  return (
    <div>
  <CarouselDefault />

  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 px-4 mt-10">
    {data.map((product) => (
      <Card key={product.id} className="w-full max-w-sm mx-auto flex flex-col bg-white dark:bg-black justify-between">

        <CardHeader shadow={false} floated={false} className="h-60 sm:h-72">
          <img
            src={product.img}
            alt={product.title}
            className="h-full w-full object-cover"
          />
        </CardHeader>

        <CardBody>
          <div className="mb-2 flex items-center justify-between">
            <Typography color="blue-gray" className="font-medium">
              {product.title}
            </Typography>

            <Typography color="blue-gray" className="font-medium">
              {product.price} so'm
            </Typography>
          </div>
        </CardBody>

        <CardFooter className="pt-0">
          <Link to={`/more/${product.id}`}>
            <Button
              ripple={false}
              fullWidth
              className="bg-pink-300 text-white shadow-none hover:scale-105"
            >
              More Info
            </Button>
          </Link>
        </CardFooter>

      </Card>
    ))}
  </div>

  <div className="mt-20">
    <FooterWithSocialLinks />
  </div>
</div>
  );
};

export default Products