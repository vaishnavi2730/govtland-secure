
"use client";

import { useState } from 'react';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { INITIAL_LAND_RECORDS } from '@/lib/mock-data';
import { Edit2, Trash2, MapPin, Search, FileDown } from 'lucide-react';

export default function ViewLandPage() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredRecords = INITIAL_LAND_RECORDS.filter(r => 
    r.surveyNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
    r.village.toLowerCase().includes(searchTerm.toLowerCase()) ||
    r.district.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'SECURE': return <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100 border-none">Secure</Badge>;
      case 'ENCROACHED': return <Badge variant="destructive">Encroached</Badge>;
      case 'DISPUTED': return <Badge variant="secondary">Disputed</Badge>;
      default: return <Badge variant="outline">{status}</Badge>;
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-primary">Land Records Database</h1>
          <p className="text-muted-foreground mt-1">Official repository of all registered government properties.</p>
        </div>
        <Button variant="outline" className="flex items-center gap-2">
          <FileDown className="w-4 h-4" />
          Export All Records
        </Button>
      </div>

      <Card className="border-none shadow-sm overflow-hidden">
        <CardHeader className="bg-white border-b">
          <div className="flex flex-col md:flex-row md:items-center gap-4">
            <CardTitle className="text-lg">Database Records</CardTitle>
            <div className="flex-1 max-w-sm ml-auto relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input 
                placeholder="Search by Survey No, Village..." 
                className="pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-accent/50">
              <TableRow>
                <TableHead>District</TableHead>
                <TableHead>Village</TableHead>
                <TableHead>Survey No</TableHead>
                <TableHead>Area (Acres)</TableHead>
                <TableHead>Department</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredRecords.map((record) => (
                <TableRow key={record.id} className="hover:bg-accent/20">
                  <TableCell className="font-medium">{record.district}</TableCell>
                  <TableCell>{record.village}</TableCell>
                  <TableCell className="font-mono text-xs">{record.surveyNumber}</TableCell>
                  <TableCell>{record.landArea}</TableCell>
                  <TableCell>{record.department}</TableCell>
                  <TableCell>{getStatusBadge(record.status)}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-primary">
                        <MapPin className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <Edit2 className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
              {filteredRecords.length === 0 && (
                <TableRow>
                  <TableCell colSpan={7} className="h-32 text-center text-muted-foreground">
                    No matching records found in database.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
