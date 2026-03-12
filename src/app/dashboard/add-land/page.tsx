
"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Save, MapPin, Loader2 } from 'lucide-react';
import { generateAlertDescription } from '@/ai/flows/alert-description-generation';
import { LandStatus } from '@/lib/types';

export default function AddLandPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    district: '',
    taluk: '',
    village: '',
    surveyNumber: '',
    landType: '',
    landArea: '',
    latitude: '',
    longitude: '',
    department: '',
    status: 'SECURE' as LandStatus,
    remarks: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Simulate database delay
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Handle encroachment AI alert if status is ENCROACHED
      if (formData.status === 'ENCROACHED') {
        const aiAlert = await generateAlertDescription({
          surveyNumber: formData.surveyNumber,
          village: formData.village
        });
        console.log('AI Generated Alert:', aiAlert.alertMessage);
        // In a real app, this would be saved to the database alerts table
      }

      alert('Land record successfully added to database.');
      router.push('/dashboard/view-land');
    } catch (error) {
      console.error('Submission failed', error);
      alert('Failed to save record. Please check details.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-primary">Add Government Land Record</h1>
        <p className="text-muted-foreground mt-1">Register new government asset with GIS coordinates.</p>
      </div>

      <form onSubmit={handleSubmit}>
        <Card className="border-none shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg">Location & Ownership Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="district">District</Label>
                <Input id="district" required placeholder="e.g. Chennai" onChange={(e) => handleChange('district', e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="taluk">Taluk</Label>
                <Input id="taluk" required placeholder="e.g. Ambattur" onChange={(e) => handleChange('taluk', e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="village">Village</Label>
                <Input id="village" required placeholder="e.g. Padi" onChange={(e) => handleChange('village', e.target.value)} />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="survey">Survey Number</Label>
                <Input id="survey" required placeholder="e.g. 124/B" onChange={(e) => handleChange('surveyNumber', e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="landType">Land Type</Label>
                <Select onValueChange={(v) => handleChange('landType', v)}>
                  <SelectTrigger id="landType">
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Agricultural">Agricultural</SelectItem>
                    <SelectItem value="Commercial">Commercial</SelectItem>
                    <SelectItem value="Residential">Residential</SelectItem>
                    <SelectItem value="Wasteland">Wasteland</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="area">Land Area (Acres)</Label>
                <Input id="area" type="number" step="0.01" required placeholder="0.00" onChange={(e) => handleChange('landArea', e.target.value)} />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t">
              <div className="space-y-2">
                <Label htmlFor="lat" className="flex items-center gap-2">
                  <MapPin className="w-3 h-3" /> Latitude
                </Label>
                <Input id="lat" type="number" step="0.000001" required placeholder="e.g. 13.0889" onChange={(e) => handleChange('latitude', e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lng" className="flex items-center gap-2">
                  <MapPin className="w-3 h-3" /> Longitude
                </Label>
                <Input id="lng" type="number" step="0.000001" required placeholder="e.g. 80.1852" onChange={(e) => handleChange('longitude', e.target.value)} />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="department">Department Owner</Label>
                <Input id="department" required placeholder="e.g. Revenue / PWD" onChange={(e) => handleChange('department', e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="status">Land Status</Label>
                <Select defaultValue="SECURE" onValueChange={(v) => handleChange('status', v)}>
                  <SelectTrigger id="status">
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="SECURE">Secure / Protected</SelectItem>
                    <SelectItem value="ENCROACHED">Encroached (Alert will be triggered)</SelectItem>
                    <SelectItem value="DISPUTED">Under Legal Dispute</SelectItem>
                    <SelectItem value="DEVELOPED">Government Developed</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="remarks">Additional Remarks</Label>
              <Textarea id="remarks" placeholder="Provide any additional details or audit notes..." onChange={(e) => handleChange('remarks', e.target.value)} />
            </div>
          </CardContent>
          <CardFooter className="flex justify-between items-center bg-accent/30 py-6">
            <p className="text-xs text-muted-foreground">
              Fields marked with required are mandatory for database storage.
            </p>
            <Button size="lg" className="min-w-[150px] font-semibold" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  <Save className="mr-2 h-4 w-4" />
                  Submit Record
                </>
              )}
            </Button>
          </CardFooter>
        </Card>
      </form>
    </div>
  );
}
