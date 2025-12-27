import { useState } from "react";
import { Layout } from "@/components/layout";
import { MOCK_STUDENTS, MOCK_FEES } from "@/lib/data";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Users, DollarSign, TrendingUp, AlertCircle, Search, CheckCircle, Clock, XCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function AdminDashboard() {
  const { toast } = useToast();
  const [searchStudent, setSearchStudent] = useState("");
  const [selectedStudent, setSelectedStudent] = useState<string | null>(null);
  const [feeAmounts, setFeeAmounts] = useState<Record<string, number>>({});

  const totalStudents = MOCK_STUDENTS.length;
  const activeStudents = MOCK_STUDENTS.filter(s => s.status === 'active').length;
  const totalFeesCollected = MOCK_FEES.filter(f => f.status === 'paid').reduce((sum, f) => sum + f.amount, 0);
  const totalFeesOutstanding = MOCK_FEES.filter(f => f.status !== 'paid').reduce((sum, f) => sum + f.amount, 0);

  const filteredStudents = MOCK_STUDENTS.filter(s =>
    s.name.toLowerCase().includes(searchStudent.toLowerCase()) ||
    s.studentId.toLowerCase().includes(searchStudent.toLowerCase())
  );

  const studentFees = selectedStudent 
    ? MOCK_FEES.filter(f => f.studentId === selectedStudent)
    : [];

  const handleMarkAsPaid = (studentId: string, feeIndex: number) => {
    toast({ 
      title: "Fee Updated", 
      description: `Fee marked as paid for student ${studentId}` 
    });
  };

  const handleSendNotification = (studentId: string) => {
    toast({ 
      title: "Notification Sent", 
      description: `Payment reminder sent to student ${studentId}` 
    });
  };

  return (
    <Layout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-display font-bold text-foreground">Admin Dashboard</h1>
          <p className="text-muted-foreground mt-1">Manage students, fees, and academic records.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="shadow-sm border-blue-200 bg-blue-50/50">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Students</p>
                  <p className="text-3xl font-bold text-blue-600">{totalStudents}</p>
                </div>
                <Users className="h-12 w-12 text-blue-500 opacity-20" />
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-sm border-green-200 bg-green-50/50">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Active Students</p>
                  <p className="text-3xl font-bold text-green-600">{activeStudents}</p>
                </div>
                <CheckCircle className="h-12 w-12 text-green-500 opacity-20" />
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-sm border-emerald-200 bg-emerald-50/50">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Fees Collected</p>
                  <p className="text-3xl font-bold text-emerald-600">${(totalFeesCollected / 1000).toFixed(0)}K</p>
                </div>
                <TrendingUp className="h-12 w-12 text-emerald-500 opacity-20" />
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-sm border-orange-200 bg-orange-50/50">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Outstanding</p>
                  <p className="text-3xl font-bold text-orange-600">${(totalFeesOutstanding / 1000).toFixed(0)}K</p>
                </div>
                <AlertCircle className="h-12 w-12 text-orange-500 opacity-20" />
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="students" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="students">Student Management</TabsTrigger>
            <TabsTrigger value="fees">Fee Management</TabsTrigger>
            <TabsTrigger value="reports">Reports</TabsTrigger>
          </TabsList>

          <TabsContent value="students" className="space-y-4">
            <Card className="shadow-sm">
              <CardHeader>
                <CardTitle>All Students</CardTitle>
                <CardDescription>Manage student records and information</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input 
                    placeholder="Search by name or ID..." 
                    className="pl-9"
                    value={searchStudent}
                    onChange={(e) => setSearchStudent(e.target.value)}
                    data-testid="input-search-students"
                  />
                </div>

                <div className="rounded-lg border overflow-hidden">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-muted/50">
                        <TableHead>Student ID</TableHead>
                        <TableHead>Name</TableHead>
                        <TableHead>Email</TableHead>
                        <TableHead>GPA</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Enrollment</TableHead>
                        <TableHead>Action</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredStudents.length === 0 ? (
                        <TableRow>
                          <TableCell colSpan={7} className="text-center py-8 text-muted-foreground">
                            No students found
                          </TableCell>
                        </TableRow>
                      ) : (
                        filteredStudents.map(student => (
                          <TableRow key={student.studentId} className="hover:bg-muted/50">
                            <TableCell className="font-mono font-semibold">{student.studentId}</TableCell>
                            <TableCell className="font-medium">{student.name}</TableCell>
                            <TableCell className="text-sm text-muted-foreground">{student.email}</TableCell>
                            <TableCell>
                              <Badge variant={student.gpa >= 3.0 ? 'default' : 'outline'}>
                                {student.gpa.toFixed(2)}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              <Badge variant={student.status === 'active' ? 'default' : 'secondary'}>
                                {student.status === 'active' ? '✓ Active' : 'Inactive'}
                              </Badge>
                            </TableCell>
                            <TableCell className="text-sm">{student.enrollmentDate}</TableCell>
                            <TableCell>
                              <Button 
                                variant="ghost" 
                                size="sm"
                                onClick={() => setSelectedStudent(student.studentId)}
                                data-testid={`button-select-student-${student.studentId}`}
                              >
                                View
                              </Button>
                            </TableCell>
                          </TableRow>
                        ))
                      )}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="fees" className="space-y-4">
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="shadow-sm">
                <CardHeader>
                  <CardTitle className="text-lg">Students</CardTitle>
                  <CardDescription>Select a student to manage fees</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 max-h-[500px] overflow-y-auto">
                    {MOCK_STUDENTS.slice(0, 20).map(student => (
                      <button
                        key={student.studentId}
                        onClick={() => setSelectedStudent(student.studentId)}
                        className={`w-full text-left p-3 rounded-lg border transition-colors ${
                          selectedStudent === student.studentId
                            ? 'bg-primary/10 border-primary'
                            : 'hover:bg-muted/50 border-border'
                        }`}
                        data-testid={`button-select-fee-student-${student.studentId}`}
                      >
                        <div className="font-semibold text-sm">{student.name}</div>
                        <div className="text-xs text-muted-foreground">{student.studentId}</div>
                      </button>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-sm">
                <CardHeader>
                  <CardTitle className="text-lg">Fee Details</CardTitle>
                  <CardDescription>
                    {selectedStudent 
                      ? `Manage fees for ${MOCK_STUDENTS.find(s => s.studentId === selectedStudent)?.name}`
                      : 'Select a student to view fees'}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {!selectedStudent ? (
                    <p className="text-center py-8 text-muted-foreground">Select a student above</p>
                  ) : (
                    <div className="space-y-4">
                      {studentFees.length === 0 ? (
                        <p className="text-center py-8 text-muted-foreground">No fees found</p>
                      ) : (
                        studentFees.map((fee, idx) => (
                          <div key={idx} className="border rounded-lg p-4 bg-muted/20">
                            <div className="flex justify-between items-start mb-2">
                              <div>
                                <p className="font-semibold">{fee.description}</p>
                                <p className="text-sm text-muted-foreground">Amount: ${fee.amount}</p>
                              </div>
                              <Badge className={
                                fee.status === 'paid' 
                                  ? 'bg-green-500/20 text-green-700 border-green-200'
                                  : fee.status === 'pending'
                                  ? 'bg-amber-500/20 text-amber-700 border-amber-200'
                                  : 'bg-red-500/20 text-red-700 border-red-200'
                              }>
                                {fee.status === 'paid' && '✓ Paid'}
                                {fee.status === 'pending' && 'Pending'}
                                {fee.status === 'overdue' && 'Overdue'}
                              </Badge>
                            </div>
                            <p className="text-xs text-muted-foreground mb-3">Due: {fee.dueDate}</p>
                            {fee.status !== 'paid' && (
                              <div className="flex gap-2">
                                <Button 
                                  size="sm" 
                                  variant="outline"
                                  onClick={() => handleMarkAsPaid(selectedStudent, idx)}
                                  data-testid={`button-mark-paid-${idx}`}
                                >
                                  Mark as Paid
                                </Button>
                                <Button 
                                  size="sm" 
                                  variant="ghost"
                                  onClick={() => handleSendNotification(selectedStudent)}
                                  data-testid={`button-send-notification-${idx}`}
                                >
                                  Send Reminder
                                </Button>
                              </div>
                            )}
                          </div>
                        ))
                      )}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="reports" className="space-y-4">
            <Card className="shadow-sm">
              <CardHeader>
                <CardTitle>Financial Overview</CardTitle>
                <CardDescription>Fee collection and outstanding payments</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                    <p className="text-sm text-muted-foreground mb-1">Collected</p>
                    <p className="text-2xl font-bold text-green-600">${totalFeesCollected.toLocaleString()}</p>
                  </div>
                  <div className="p-4 bg-orange-50 rounded-lg border border-orange-200">
                    <p className="text-sm text-muted-foreground mb-1">Outstanding</p>
                    <p className="text-2xl font-bold text-orange-600">${totalFeesOutstanding.toLocaleString()}</p>
                  </div>
                  <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <p className="text-sm text-muted-foreground mb-1">Collection Rate</p>
                    <p className="text-2xl font-bold text-blue-600">
                      {Math.round((totalFeesCollected / (totalFeesCollected + totalFeesOutstanding)) * 100)}%
                    </p>
                  </div>
                  <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                    <p className="text-sm text-muted-foreground mb-1">Total Revenue</p>
                    <p className="text-2xl font-bold text-purple-600">
                      ${(totalFeesCollected + totalFeesOutstanding).toLocaleString()}
                    </p>
                  </div>
                </div>

                <div className="bg-muted/20 p-4 rounded-lg border">
                  <h4 className="font-semibold mb-3">Payment Status Summary</h4>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between p-2 bg-white rounded border border-green-100">
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        <span className="text-sm">Paid</span>
                      </div>
                      <span className="font-semibold">{MOCK_FEES.filter(f => f.status === 'paid').length} fees</span>
                    </div>
                    <div className="flex items-center justify-between p-2 bg-white rounded border border-amber-100">
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4 text-amber-600" />
                        <span className="text-sm">Pending</span>
                      </div>
                      <span className="font-semibold">{MOCK_FEES.filter(f => f.status === 'pending').length} fees</span>
                    </div>
                    <div className="flex items-center justify-between p-2 bg-white rounded border border-red-100">
                      <div className="flex items-center gap-2">
                        <XCircle className="h-4 w-4 text-red-600" />
                        <span className="text-sm">Overdue</span>
                      </div>
                      <span className="font-semibold">{MOCK_FEES.filter(f => f.status === 'overdue').length} fees</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
}
