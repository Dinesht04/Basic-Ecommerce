'use client';

import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { redirect } from 'next/navigation';

type productProps = {
  index: string;
};

export default function ProductCard({ index }: productProps) {
  return (
    <div
      onClick={() => {
        redirect(`/product/${index}`);
      }}
    >
      <Card>
        <CardHeader>
          <CardTitle>Card Title: {index}</CardTitle>
          <CardDescription>Card Description</CardDescription>
          <CardAction>Card Action</CardAction>
        </CardHeader>
        <CardContent>
          <p>Card Content</p>
        </CardContent>
        <CardFooter>
          <p>Card Footer</p>
        </CardFooter>
      </Card>
    </div>
  );
}
