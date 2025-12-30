import { useState } from "react";
import { motion } from "framer-motion";
import { useAuth } from "@/lib/auth";
import { useLocation } from "wouter";
import { Layout } from "@/components/layout";
import { PaymentModal } from "@/components/payment-modal";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AlertCircle, CheckCircle, Clock, TrendingUp } from "lucide-react";

const mockFees = [
  { id: 1, description: "Spring Semester Tuition", amount: 5000, dueDate: "2025-01-15", status: "pending" as const },
  { id: 2, description: "Lab Fee", amount: 500, dueDate: "2025-02-01", status: "pending" as const },
  { id: 3, description: "Fall Semester Tuition", amount: 5000, dueDate: "2024-08-15", status: "paid" as const, paidDate: "2024-08-10" },
  { id: 4, description: "Library Fee", amount: 200, dueDate: "2024-12-01", status: "paid" as const, paidDate: "2024-11-28" },
];

export default function StudentFees() {
  const { user } = useAuth();
  const [, setLocation] = useLocation();
  const [paymentModal, setPaymentModal] = useState<{ open: boolean; amount: number; feeId: number }>({
    open: false,
    amount: 0,
    feeId: 0,
  });
  const [paidFees, setPaidFees] = useState<number[]>(
    mockFees.filter(f => f.status === "paid").map(f => f.id)
  );

  if (!user) {
    setLocation("/");
    return null;
  }

  const totalFees = mockFees.reduce((sum, f) => sum + f.amount, 0);
  const totalPaid = mockFees.filter(f => paidFees.includes(f.id)).reduce((sum, f) => sum + f.amount, 0);
  const totalPending = totalFees - totalPaid;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  };

  const handlePaymentSuccess = (feeId: number) => {
    setPaidFees([...paidFees, feeId]);
  };

  const handlePayNow = (fee: typeof mockFees[0]) => {
    if (!paidFees.includes(fee.id)) {
      setPaymentModal({ open: true, amount: fee.amount, feeId: fee.id });
    }
  };

  return (
    <Layout>
      <motion.div
        className="space-y-8"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={itemVariants}>
          <h1 className="text-3xl font-display font-bold text-foreground">Fee & Payments</h1>
          <p className="text-muted-foreground mt-1">Manage your tuition and fees with secure credit card payments</p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-4"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants} whileHover={{ scale: 1.02 }} transition={{ type: "spring", stiffness: 300 }}>
            <Card className="shadow-sm border-emerald-200 bg-emerald-50/50 overflow-hidden relative hover:shadow-lg transition-shadow cursor-pointer">
              <motion.div
                className="absolute top-0 right-0 w-32 h-32 bg-emerald-100 rounded-full blur-3xl -mr-16 -mt-16 opacity-50"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 4, repeat: Infinity }}
              />
              <CardContent className="pt-6 relative z-10">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm text-muted-foreground font-medium">Total Fees</p>
                  <TrendingUp className="h-4 w-4 text-emerald-600" />
                </div>
                <motion.p
                  className="text-3xl font-bold text-emerald-600"
                  initial={{ scale: 0.8 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.3 }}
                >
                  ${totalFees.toLocaleString()}
                </motion.p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants} whileHover={{ scale: 1.02 }} transition={{ type: "spring", stiffness: 300 }}>
            <Card className="shadow-sm border-green-200 bg-green-50/50 overflow-hidden relative hover:shadow-lg transition-shadow cursor-pointer">
              <motion.div
                className="absolute top-0 right-0 w-32 h-32 bg-green-100 rounded-full blur-3xl -mr-16 -mt-16 opacity-50"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 4, repeat: Infinity, delay: 0.5 }}
              />
              <CardContent className="pt-6 relative z-10">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm text-muted-foreground font-medium">Paid</p>
                  <CheckCircle className="h-4 w-4 text-green-600" />
                </div>
                <motion.p
                  className="text-3xl font-bold text-green-600"
                  initial={{ scale: 0.8 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.4 }}
                >
                  ${totalPaid.toLocaleString()}
                </motion.p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants} whileHover={{ scale: 1.02 }} transition={{ type: "spring", stiffness: 300 }}>
            <Card className="shadow-sm border-orange-200 bg-orange-50/50 overflow-hidden relative hover:shadow-lg transition-shadow cursor-pointer">
              <motion.div
                className="absolute top-0 right-0 w-32 h-32 bg-orange-100 rounded-full blur-3xl -mr-16 -mt-16 opacity-50"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 4, repeat: Infinity, delay: 1 }}
              />
              <CardContent className="pt-6 relative z-10">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm text-muted-foreground font-medium">Pending</p>
                  <AlertCircle className="h-4 w-4 text-orange-600" />
                </div>
                <motion.p
                  className="text-3xl font-bold text-orange-600"
                  initial={{ scale: 0.8 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.5 }}
                >
                  ${totalPending.toLocaleString()}
                </motion.p>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Tabs defaultValue="all" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="all">All Fees</TabsTrigger>
              <TabsTrigger value="pending">Pending</TabsTrigger>
              <TabsTrigger value="paid">Paid</TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="space-y-3 mt-6">
              <motion.div
                className="space-y-3"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
              >
                {mockFees.map((fee) => (
                  <motion.div key={fee.id} variants={itemVariants} whileHover={{ scale: 1.01, y: -2 }} transition={{ type: "spring", stiffness: 300 }}>
                    <Card className="shadow-sm hover:shadow-lg transition-all overflow-hidden cursor-pointer">
                      <motion.div className="h-1 bg-gradient-to-r from-primary via-blue-500 to-purple-500" />
                      <CardContent className="pt-6 pb-6">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h3 className="font-semibold text-lg mb-1">{fee.description}</h3>
                            <p className="text-sm text-muted-foreground mb-3">Due: {fee.dueDate}</p>
                            {paidFees.includes(fee.id) && fee.paidDate && (
                              <motion.p
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="text-xs text-green-600 font-medium"
                              >
                                ✓ Paid on {fee.paidDate}
                              </motion.p>
                            )}
                          </div>
                          <div className="text-right">
                            <p className="text-2xl font-bold text-foreground mb-2">${fee.amount}</p>
                            {paidFees.includes(fee.id) ? (
                              <motion.div
                                initial={{ scale: 0.8 }}
                                animate={{ scale: 1 }}
                              >
                                <Badge className="bg-green-500/20 text-green-700 border-green-200">✓ Paid</Badge>
                              </motion.div>
                            ) : (
                              <Badge variant="outline" className="border-orange-200 text-orange-700">Pending</Badge>
                            )}
                          </div>
                        </div>
                        {!paidFees.includes(fee.id) && (
                          <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="mt-4"
                          >
                            <Button
                              onClick={() => handlePayNow(fee)}
                              className="w-full bg-gradient-to-r from-primary to-blue-600 hover:opacity-90"
                              data-testid={`button-pay-fee-${fee.id}`}
                            >
                              💳 Pay ${fee.amount} with Credit Card
                            </Button>
                          </motion.div>
                        )}
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </motion.div>
            </TabsContent>

            <TabsContent value="pending" className="space-y-3 mt-6">
              <motion.div
                className="space-y-3"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
              >
                {mockFees
                  .filter(f => !paidFees.includes(f.id))
                  .map((fee) => (
                    <motion.div key={fee.id} variants={itemVariants} whileHover={{ scale: 1.01, y: -2 }} transition={{ type: "spring", stiffness: 300 }}>
                      <Card className="shadow-sm hover:shadow-lg transition-all overflow-hidden cursor-pointer">
                        <motion.div className="h-1 bg-gradient-to-r from-orange-500 to-red-500" />
                        <CardContent className="pt-6 pb-6">
                          <div className="flex items-start justify-between mb-4">
                            <div>
                              <h3 className="font-semibold text-lg">{fee.description}</h3>
                              <p className="text-sm text-muted-foreground">Due: {fee.dueDate}</p>
                            </div>
                            <p className="text-2xl font-bold">${fee.amount}</p>
                          </div>
                          <Button
                            onClick={() => handlePayNow(fee)}
                            className="w-full bg-gradient-to-r from-primary to-blue-600"
                            data-testid={`button-pay-pending-${fee.id}`}
                          >
                            💳 Pay Now
                          </Button>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
              </motion.div>
            </TabsContent>

            <TabsContent value="paid" className="space-y-3 mt-6">
              <motion.div
                className="space-y-3"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
              >
                {mockFees
                  .filter(f => paidFees.includes(f.id))
                  .map((fee) => (
                    <motion.div key={fee.id} variants={itemVariants} whileHover={{ scale: 1.01, y: -2 }} transition={{ type: "spring", stiffness: 300 }}>
                      <Card className="shadow-sm overflow-hidden bg-green-50/30 cursor-pointer hover:shadow-lg transition-all">
                        <motion.div className="h-1 bg-gradient-to-r from-green-500 to-emerald-500" />
                        <CardContent className="pt-6 pb-6">
                          <div className="flex items-start justify-between">
                            <div>
                              <h3 className="font-semibold text-lg">{fee.description}</h3>
                              <p className="text-sm text-muted-foreground">Paid: {fee.paidDate}</p>
                            </div>
                            <div className="text-right">
                              <p className="text-2xl font-bold text-green-600 mb-2">${fee.amount}</p>
                              <Badge className="bg-green-500/20 text-green-700 border-green-200">✓ Paid</Badge>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
              </motion.div>
            </TabsContent>
          </Tabs>
        </motion.div>
      </motion.div>

      <PaymentModal
        open={paymentModal.open}
        onOpenChange={(open) => setPaymentModal({ ...paymentModal, open })}
        amount={paymentModal.amount}
        studentId={user.id}
        onSuccess={() => handlePaymentSuccess(paymentModal.feeId)}
      />
    </Layout>
  );
}
