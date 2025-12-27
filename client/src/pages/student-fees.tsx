import { Layout } from "@/components/layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MOCK_FEES } from "@/lib/data";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { DollarSign, AlertCircle, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function StudentFees() {
  const { toast } = useToast();
  
  const studentId = 'S001';
  const studentFees = MOCK_FEES.filter(f => f.studentId === studentId);
  const totalDue = studentFees.filter(f => f.status !== 'paid').reduce((sum, f) => sum + f.amount, 0);
  const totalPaid = studentFees.filter(f => f.status === 'paid').reduce((sum, f) => sum + f.amount, 0);

  const handlePayNow = () => {
    toast({ 
      title: "Payment Initiated", 
      description: "Redirecting to payment gateway..." 
    });
  };

  return (
    <Layout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-display font-bold text-foreground">Student Fees & Payments</h1>
          <p className="text-muted-foreground mt-1">Manage your tuition and fees</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="shadow-sm border-green-200 bg-green-50/50">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Paid</p>
                  <p className="text-3xl font-bold text-green-600">${totalPaid.toLocaleString()}</p>
                </div>
                <CheckCircle className="h-12 w-12 text-green-500 opacity-20" />
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-sm border-amber-200 bg-amber-50/50">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Amount Due</p>
                  <p className="text-3xl font-bold text-amber-600">${totalDue.toLocaleString()}</p>
                </div>
                <AlertCircle className="h-12 w-12 text-amber-500 opacity-20" />
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Payment Status</p>
                  <p className="text-2xl font-bold">
                    {totalDue === 0 ? '✓ Clear' : 'Pending'}
                  </p>
                </div>
                <DollarSign className="h-12 w-12 text-primary opacity-20" />
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="shadow-sm">
          <CardHeader>
            <div className="flex justify-between items-center">
              <div>
                <CardTitle>Fee Summary</CardTitle>
                <CardDescription>All tuition and fee records</CardDescription>
              </div>
              {totalDue > 0 && (
                <Button 
                  className="font-semibold"
                  onClick={handlePayNow}
                  data-testid="button-pay-now"
                >
                  Pay Now
                </Button>
              )}
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Description</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Due Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {studentFees.map((fee, idx) => (
                  <TableRow key={idx}>
                    <TableCell className="font-medium">{fee.description}</TableCell>
                    <TableCell>${fee.amount.toLocaleString()}</TableCell>
                    <TableCell>{fee.dueDate}</TableCell>
                    <TableCell>
                      {fee.status === 'paid' && (
                        <Badge className="bg-green-500/20 text-green-700 border-green-200">Paid</Badge>
                      )}
                      {fee.status === 'pending' && (
                        <Badge variant="outline" className="border-amber-200 text-amber-700">Pending</Badge>
                      )}
                      {fee.status === 'overdue' && (
                        <Badge variant="destructive">Overdue</Badge>
                      )}
                    </TableCell>
                    <TableCell>
                      {fee.status === 'pending' && (
                        <Button variant="ghost" size="sm" data-testid={`button-pay-fee-${idx}`}>
                          Pay
                        </Button>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
