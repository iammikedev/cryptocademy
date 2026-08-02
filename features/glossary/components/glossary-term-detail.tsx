import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getGlossaryTerm, type GlossaryTerm } from "@/features/glossary/data/terms";
import { getAllLessons } from "@/shared/content";

interface GlossaryTermDetailProps {
  term: GlossaryTerm;
}

export function GlossaryTermDetail({ term }: GlossaryTermDetailProps) {
  const relatedTerms = term.relatedTermIds
    .map((id) => getGlossaryTerm(id))
    .filter((related): related is GlossaryTerm => related !== undefined);

  const allLessons = getAllLessons();
  const relatedLessons = term.relatedLessonIds
    .map((lessonId) => allLessons.find((lesson) => lesson.id === lessonId))
    .filter((lesson): lesson is NonNullable<typeof lesson> => lesson !== undefined);

  return (
    <div className="flex flex-col gap-4">
      <Card>
        <CardContent className="pt-6">
          <p className="text-sm leading-relaxed text-foreground">{term.definition}</p>
        </CardContent>
      </Card>

      {relatedLessons.length > 0 ? (
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Related lessons</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            {relatedLessons.map((lesson) => (
              <Link key={lesson.id} href={`/learn/${lesson.level}/${lesson.slug}`}>
                <Badge variant="outline" className="hover:border-primary/60">
                  {lesson.title}
                </Badge>
              </Link>
            ))}
          </CardContent>
        </Card>
      ) : null}

      {relatedTerms.length > 0 ? (
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Related terms</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            {relatedTerms.map((related) => (
              <Link key={related.id} href={`/glossary/${related.id}`}>
                <Badge variant="outline" className="hover:border-primary/60">
                  {related.term}
                </Badge>
              </Link>
            ))}
          </CardContent>
        </Card>
      ) : null}
    </div>
  );
}
