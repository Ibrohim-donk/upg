import React from 'react'
import instance from '../utilis/axios'
import { useQuery } from '@tanstack/react-query'

import {
    Card,
    CardHeader,
    CardBody,
    Typography,
    Button,
} from "@material-tailwind/react";
import { Link, useParams } from 'react-router-dom';
import { PulseLoader } from 'react-spinners';

const Moreinfo = () => {


    let { id } = useParams()
    async function getProductId() {
        let res = await instance.get(`/products/${id}`)
        return res.data
    }

    const { isLoading, error, data } = useQuery({
        queryKey: ["getProductId"],
        queryFn: getProductId
    })

    if (isLoading) return <PulseLoader
        color="#000000"
        size={10}
    />
    if (error) return <h1>error.massage</h1>

    return (
        <div>
            <Card className="w-full max-w-[48rem] flex-row">
                <CardHeader
                    shadow={false}
                    floated={false}
                    className="m-0 w-2/5 shrink-0 rounded-r-none"
                >
                    <img
                        src={data?.img}
                        alt="card-image"
                        className="h-full w-full object-cover"
                    />
                </CardHeader>
                <CardBody>
                    <Typography variant="h6" color="gray" className="mb-4 uppercase">
                        {data?.title}
                    </Typography>
                    <Typography variant="h4" color="blue-gray" className="mb-2">
                        {data?.price}
                    </Typography>
                    <Typography color="gray" className="mb-8 font-normal">
                        {data?.desc}
                    </Typography>
                    <a href="#" className="inline-block">
                        <Link to={"/"}>
                            <Button variant="text" className="flex items-center gap-2">
                                Back to
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                    strokeWidth={2}
                                    className="h-4 w-4"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3"
                                    />
                                </svg>
                            </Button></Link>
                    </a>
                </CardBody>
            </Card>
        </div>
    )
}

export default Moreinfo