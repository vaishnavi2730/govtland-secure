
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { INITIAL_ALERTS } from '@/lib/mock-data';
import { AlertTriangle, Clock, MapPin, CheckCircle2, MoreVertical, ShieldAlert } from 'lucide-react';
import { format } from 'date-fns';
import { Button } from '@/components/ui/button';

export default function AlertsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-primary">Encroachment Alerts</h1>
        <p className="text-muted-foreground mt-1">AI-monitored suspicious activities on government properties.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-3 space-y-4">
          {INITIAL_ALERTS.map((alert) => (
            <Card key={alert.id} className="border-l-4 border-l-destructive border-t-0 border-r-0 border-b-0 shadow-sm hover:shadow-md transition-all">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4">
                    <div className="p-2.5 bg-destructive/10 rounded-xl mt-1">
                      <ShieldAlert className="w-6 h-6 text-destructive" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg text-primary">Encroachment Warning</h3>
                      <p className="text-muted-foreground mt-1 text-sm leading-relaxed">
                        {alert.message}
                      </p>
                      <div className="flex flex-wrap items-center gap-4 mt-4 text-xs text-muted-foreground font-medium">
                        <div className="flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-primary" />
                          Survey No {alert.surveyNumber}, {alert.village}
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-primary" />
                          Detected: {format(new Date(alert.timestamp), 'PPP p')}
                        </div>
                        <div className="px-2 py-0.5 bg-destructive/10 text-destructive rounded-full border border-destructive/20 uppercase tracking-tighter text-[10px] font-bold">
                          Urgent Review
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <Button variant="outline" size="sm" className="h-9 gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                      Mark Resolved
                    </Button>
                    <button className="p-2 text-muted-foreground hover:bg-accent rounded-full">
                      <MoreVertical className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
          {INITIAL_ALERTS.length === 0 && (
            <div className="flex flex-col items-center justify-center py-20 bg-white rounded-xl border border-dashed">
              <div className="p-4 bg-emerald-50 rounded-full mb-4">
                <CheckCircle2 className="w-10 h-10 text-emerald-500" />
              </div>
              <p className="text-lg font-semibold">All Clear</p>
              <p className="text-sm text-muted-foreground">No encroachment alerts detected in the system.</p>
            </div>
          )}
        </div>

        <div className="space-y-6">
          <Card className="border-none bg-accent/30 shadow-none">
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-primary" />
                Alert Stats
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Critical</span>
                <span className="font-bold text-destructive">01</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Warning</span>
                <span className="font-bold text-amber-500">00</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Resolved (MTD)</span>
                <span className="font-bold text-emerald-600">05</span>
              </div>
              <div className="pt-4 border-t">
                <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">System Status</p>
                <div className="flex items-center gap-2 mt-2">
                  <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                  <span className="text-xs font-semibold">Monitoring Active</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm">
            <CardHeader>
              <CardTitle className="text-base">AI Analysis</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground italic leading-relaxed">
                "System is using GenAI to analyze land records. Current confidence score for encroachment detection is 94.2% based on latest survey data inputs."
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
