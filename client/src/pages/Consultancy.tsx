import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Briefcase } from "lucide-react";

export default function Consultancy() {
  return (
    <div className="bg-slate-50 min-h-screen py-16 sm:py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <Badge className="mb-4 bg-blue-100 text-blue-800 border-blue-200 px-4 py-1 text-xs font-bold uppercase tracking-wider">
          Innovation &amp; Research
        </Badge>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
          Consultancy
        </h1>
        <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto mb-10">
          Industry consultancy services, technical advisory, and collaborative R&amp;D engagements led by IEDC ECE.
        </p>
        <Card className="bg-white border-slate-200 rounded-2xl shadow-sm max-w-xl mx-auto">
          <CardContent className="p-8 sm:p-10 flex flex-col items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-700 flex items-center justify-center">
              <Briefcase className="w-6 h-6" />
            </div>
            <h2 className="text-xl font-bold text-slate-900">Details Coming Soon</h2>
            <p className="text-sm text-slate-600">
              Consultancy projects and engagement details are being compiled and will be updated shortly.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
