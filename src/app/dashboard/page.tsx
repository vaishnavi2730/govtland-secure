
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  ShieldCheck, 
  AlertTriangle, 
  MapPin, 
  Layers,
  ArrowUpRight,
  TrendingUp,
  Clock
} from 'lucide-react';
import { INITIAL_LAND_RECORDS, INITIAL_ALERTS } from '@/lib/mock-data';
import { formatDistanceToNow } from 'date-fns';

export default function DashboardHome() {
  const totalLands = INITIAL_LAND_RECORDS.length;
  const encroachedCount = INITIAL_LAND_RECORDS.filter(l => l.status === 'ENCROACHED').length;
  const secureCount = totalLands - encroachedCount;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-primary">System Overview</h1>
        <p className="text-muted-foreground mt-1">Monitoring the integrity of government land assets across districts.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="hover:shadow-md transition-shadow border-none">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Records</CardTitle>
            <div className="p-2 bg-primary/10 rounded-lg">
              <Layers className="h-4 w-4 text-primary" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalLands}</div>
            <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
              <ArrowUpRight className="h-3 w-3 text-emerald-500" />
              <span>+2 this month</span>
            </p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow border-none">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Secure Land</CardTitle>
            <div className="p-2 bg-emerald-100 rounded-lg">
              <ShieldCheck className="h-4 w-4 text-emerald-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{secureCount}</div>
            <p className="text-xs text-muted-foreground mt-1">
              {(secureCount / totalLands * 100).toFixed(1)}% Compliance rate
            </p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow border-none">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Active Alerts</CardTitle>
            <div className="p-2 bg-destructive/10 rounded-lg">
              <AlertTriangle className="h-4 w-4 text-destructive" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{encroachedCount}</div>
            <p className="text-xs text-destructive mt-1 font-medium">
              Immediate action required
            </p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow border-none">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">GIS Markers</CardTitle>
            <div className="p-2 bg-secondary/20 rounded-lg">
              <MapPin className="h-4 w-4 text-secondary-foreground" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalLands}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Real-time synchronization
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 border-none">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-primary" />
              Recent Activity Log
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {INITIAL_LAND_RECORDS.map((record) => (
                <div key={record.id} className="flex items-start gap-4 pb-4 border-b last:border-0 last:pb-0">
                  <div className={`p-2 rounded-full mt-1 ${record.status === 'ENCROACHED' ? 'bg-destructive/10' : 'bg-primary/10'}`}>
                    <Clock className={`h-4 w-4 ${record.status === 'ENCROACHED' ? 'text-destructive' : 'text-primary'}`} />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">
                      {record.status === 'ENCROACHED' ? 'Critical Alert: Encroachment Detected' : 'Record Updated'}
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      Survey No {record.surveyNumber}, {record.village}, {record.district}
                    </p>
                    <p className="text-[10px] text-muted-foreground mt-1 font-mono uppercase">
                      {formatDistanceToNow(new Date(record.createdAt))} ago
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="border-none bg-primary text-white">
          <CardHeader>
            <CardTitle className="text-lg">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <button className="w-full text-left p-4 rounded-xl bg-white/10 hover:bg-white/20 transition-colors border border-white/20">
              <p className="text-sm font-semibold">Generate Monthly Report</p>
              <p className="text-xs opacity-70">Export all records to PDF/Excel</p>
            </button>
            <button className="w-full text-left p-4 rounded-xl bg-white/10 hover:bg-white/20 transition-colors border border-white/20">
              <p className="text-sm font-semibold">Audit History</p>
              <p className="text-xs opacity-70">View detailed change logs</p>
            </button>
            <button className="w-full text-left p-4 rounded-xl bg-white/10 hover:bg-white/20 transition-colors border border-white/20">
              <p className="text-sm font-semibold">Department Coordination</p>
              <p className="text-xs opacity-70">Notify revenue officers</p>
            </button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
