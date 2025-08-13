import Image from "next/image";
import { ArrowRight } from "lucide-react";
import type { Article } from "@/lib/types";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CategoryIcon } from "./category-icon";

interface NewsCardProps {
  article: Article;
  onReadMore: (article: Article) => void;
}

export function NewsCard({ article, onReadMore }: NewsCardProps) {
  return (
    <Card className="flex flex-col overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      <CardHeader className="p-0">
        <div className="relative h-48 w-full">
          <Image
            src={article.imageUrl}
            alt={article.title}
            fill
            className="object-cover"
            data-ai-hint={article.imageHint}
          />
        </div>
        <div className="p-4">
          <Badge variant="secondary" className="mb-2">
            <CategoryIcon category={article.category} className="mr-2 h-4 w-4" />
            {article.category}
          </Badge>
          <CardTitle className="font-headline text-xl leading-tight">
            {article.title}
          </CardTitle>
        </div>
      </CardHeader>
      <CardContent className="flex-grow p-4 pt-0">
        <p className="text-muted-foreground text-sm line-clamp-3">
          {article.content}
        </p>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button
          variant="link"
          className="p-0 text-primary hover:text-primary/80"
          onClick={() => onReadMore(article)}
        >
          Read Full Article <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </CardFooter>
    </Card>
  );
}
