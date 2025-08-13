"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { LogOut, Filter as FilterIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { NewsCard } from "@/components/news-card";
import { SummarizeButton } from "@/components/summarize-button";
import { allArticles, categories } from "@/lib/mock-data";
import type { Article, CategoryName } from "@/lib/types";
import { CategoryIcon } from "@/components/category-icon";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { usePrivy } from "@privy-io/react-auth";

export default function DashboardPage() {
  const router = useRouter();
  const { ready, authenticated, logout } = usePrivy();
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryName | "All">("All");
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);

  const filteredArticles =
    selectedCategory === "All"
      ? allArticles
      : allArticles.filter((article) => article.category === selectedCategory);

  const handleLogout = async () => {
    await logout();
    router.push("/");
  };
  
  if (!ready) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>
  }

  if (ready && !authenticated) {
    router.push("/");
    return null;
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-20 bg-background/80 backdrop-blur-md border-b">
        <div className="container mx-auto px-4 py-3 flex justify-between items-center">
          <h1 className="font-headline text-3xl font-bold text-primary">
            NewsSurf
          </h1>
          <Button variant="ghost" onClick={handleLogout}>
            <LogOut className="mr-2 h-4 w-4" />
            Logout
          </Button>
        </div>
      </header>

      <main className="container mx-auto p-4 md:p-8">
        <section className="mb-8">
          <h2 className="font-headline text-2xl font-semibold mb-4 flex items-center gap-2">
            <FilterIcon className="h-5 w-5" />
            Filter by Category
          </h2>
          <div className="flex flex-wrap gap-2">
            <Button
              variant={selectedCategory === "All" ? "default" : "outline"}
              onClick={() => setSelectedCategory("All")}
              className={`transition-all ${
                selectedCategory === "All"
                  ? "bg-accent text-accent-foreground hover:bg-accent/90"
                  : ""
              }`}
            >
              All
            </Button>
            {categories.map((category) => (
              <Button
                key={category.name}
                variant={selectedCategory === category.name ? "default" : "outline"}
                onClick={() => setSelectedCategory(category.name)}
                className={`transition-all ${
                  selectedCategory === category.name
                    ? "bg-accent text-accent-foreground hover:bg-accent/90"
                    : ""
                }`}
              >
                <CategoryIcon category={category.name} className="mr-2 h-4 w-4" />
                {category.name}
              </Button>
            ))}
          </div>
        </section>

        <section>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredArticles.map((article) => (
              <NewsCard
                key={article.id}
                article={article}
                onReadMore={setSelectedArticle}
              />
            ))}
          </div>
        </section>
      </main>

      <Dialog
        open={!!selectedArticle}
        onOpenChange={(isOpen) => !isOpen && setSelectedArticle(null)}
      >
        <DialogContent className="max-w-3xl w-[90vw] h-[90vh] flex flex-col p-0">
          {selectedArticle && (
            <>
              <DialogHeader className="p-6 pb-0">
                <Badge variant="secondary" className="mb-2 w-fit">
                  <CategoryIcon
                    category={selectedArticle.category}
                    className="mr-2 h-4 w-4"
                  />
                  {selectedArticle.category}
                </Badge>
                <DialogTitle className="font-headline text-3xl leading-tight">
                  {selectedArticle.title}
                </DialogTitle>
                <div className="text-sm text-muted-foreground pt-2">
                  By {selectedArticle.author} &bull;{" "}
                  {selectedArticle.publicationDate}
                </div>
              </DialogHeader>
              <ScrollArea className="flex-grow">
                <div className="p-6 pt-4">
                  <div className="relative h-64 w-full rounded-lg overflow-hidden my-4">
                    <Image
                      src={selectedArticle.imageUrl}
                      alt={selectedArticle.title}
                      fill
                      className="object-cover"
                      data-ai-hint={selectedArticle.imageHint}
                    />
                  </div>
                  <div className="text-foreground/90 leading-relaxed space-y-4">
                    {selectedArticle.content
                      .split("\n")
                      .map((paragraph, index) => (
                        <p key={index}>{paragraph}</p>
                      ))}
                  </div>
                  <SummarizeButton articleText={selectedArticle.content} />
                </div>
              </ScrollArea>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
