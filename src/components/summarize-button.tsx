"use client";

import { useState } from "react";
import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getSummary } from "@/app/actions";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

interface SummarizeButtonProps {
  articleText: string;
}

export function SummarizeButton({ articleText }: SummarizeButtonProps) {
  const [summary, setSummary] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSummarize = async () => {
    setIsLoading(true);
    setSummary(null);

    const result = await getSummary(articleText);

    if (result.error) {
        toast({
            variant: "destructive",
            title: "Summarization Failed",
            description: result.error,
        });
    } else if (result.summary) {
      setSummary(result.summary);
    }

    setIsLoading(false);
  };

  return (
    <div className="mt-6">
      <Button
        onClick={handleSummarize}
        disabled={isLoading}
        className="w-full sm:w-auto bg-accent text-accent-foreground hover:bg-accent/90"
      >
        {isLoading ? (
          <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-current"></div>
        ) : (
          <>
            <Sparkles className="mr-2 h-4 w-4" />
            Generate AI Summary
          </>
        )}
      </Button>
      
      {summary && (
        <Card className="mt-4 bg-primary/10 border-primary/20">
          <CardHeader>
            <CardTitle className="font-headline text-lg flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-primary" />
              Article Summary
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-foreground/90">{summary}</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
