import { useState } from "react";
import { Link } from "wouter";
import { Search, ChevronRight, BookOpen } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { departments } from "@/data/mock-data";

export default function Departments() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState<string | null>(null);

  const filteredDepts = departments.filter((dept) => {
    const matchesSearch = dept.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filter ? dept.category === filter : true;
    return matchesSearch && matchesFilter;
  });

  const categories = Array.from(new Set(departments.map(d => d.category)));

  return (
    <Layout>
      <PageHeader 
        title="Departments" 
        description="Discover our diverse academic departments, each dedicated to excellence in teaching, research, and innovation."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        {/* Filters and Search */}
        <div className="flex flex-col md:flex-row gap-6 justify-between items-center mb-12">
          <div className="flex gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
            <Badge 
              variant={filter === null ? "default" : "outline"}
              className="cursor-pointer px-4 py-2 text-sm rounded-full no-default-hover-elevate hover:bg-primary/10 transition-colors"
              onClick={() => setFilter(null)}
            >
              All
            </Badge>
            {categories.map(cat => (
              <Badge 
                key={cat}
                variant={filter === cat ? "default" : "outline"}
                className="cursor-pointer px-4 py-2 text-sm rounded-full no-default-hover-elevate hover:bg-primary/10 transition-colors whitespace-nowrap"
                onClick={() => setFilter(cat)}
              >
                {cat}
              </Badge>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <Input 
              placeholder="Search departments..." 
              className="pl-10 rounded-full border-slate-200 bg-white shadow-sm h-11"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {/* Grid */}
        {filteredDepts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredDepts.map((dept) => (
              <Link key={dept.id} href={`/departments/${dept.id}`}>
                <Card className="h-full flex flex-col hover:shadow-xl transition-all duration-300 border-slate-200 group cursor-pointer overflow-hidden">
                  <div className="h-2 w-full bg-primary group-hover:bg-accent transition-colors"></div>
                  <CardHeader className="pb-4">
                    <div className="flex justify-between items-start mb-2">
                      <div className="p-3 bg-slate-50 rounded-xl group-hover:bg-primary/5 transition-colors">
                        <BookOpen className="h-6 w-6 text-primary" />
                      </div>
                      <Badge variant="secondary" className="bg-slate-100 text-slate-600 hover:bg-slate-200">{dept.category}</Badge>
                    </div>
                    <CardTitle className="text-2xl font-display font-bold text-primary group-hover:text-accent transition-colors">
                      {dept.name}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex-1 flex flex-col justify-between">
                    <p className="text-slate-600 mb-6 line-clamp-3">
                      {dept.description}
                    </p>
                    <div className="flex items-center text-sm font-semibold text-primary group-hover:text-accent transition-colors mt-auto">
                      View details <ChevronRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-2xl border border-slate-200 border-dashed">
            <BookOpen className="mx-auto h-12 w-12 text-slate-300 mb-4" />
            <h3 className="text-xl font-bold text-slate-700 mb-2">No departments found</h3>
            <p className="text-slate-500">Try adjusting your search or filters.</p>
            <Button 
              variant="outline" 
              className="mt-6 rounded-full"
              onClick={() => {setSearchTerm(""); setFilter(null)}}
            >
              Clear Filters
            </Button>
          </div>
        )}
      </div>
    </Layout>
  );
}
