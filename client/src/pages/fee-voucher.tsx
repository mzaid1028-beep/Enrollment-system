import { useState } from "react";
import { motion } from "framer-motion";
import { useAuth } from "@/lib/auth";
import { useLocation } from "wouter";
import { Layout } from "@/components/layout";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Download, Printer, DollarSign } from "lucide-react";

const mockFeeVouchers = [
  { id: 1, description: "Spring Semester Tuition", amount: 5000, dueDate: "2025-01-15", voucherId: "VOC-2025-0001", semester: "Spring 2025" },
  { id: 2, description: "Lab Fee", amount: 500, dueDate: "2025-02-01", voucherId: "VOC-2025-0002", semester: "Spring 2025" },
  { id: 3, description: "Library Fee", amount: 200, dueDate: "2025-03-01", voucherId: "VOC-2025-0003", semester: "Spring 2025" },
];

export default function FeeVoucher() {
  const { user } = useAuth();
  const [selectedVoucher, setSelectedVoucher] = useState<typeof mockFeeVouchers[0] | null>(null);

  if (!user) {
    useLocation()[1]("/");
    return null;
  }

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

  const handleDownloadVoucher = () => {
    const element = document.getElementById('fee-voucher');
    if (element) {
      const printContent = element.innerHTML;
      const originalContent = document.body.innerHTML;
      document.body.innerHTML = printContent;
      window.print();
      document.body.innerHTML = originalContent;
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
          <h1 className="text-4xl font-display font-bold bg-gradient-to-r from-emerald-400 via-teal-500 to-cyan-600 bg-clip-text text-transparent">Fee Vouchers</h1>
          <p className="text-muted-foreground mt-2">Generate and print your fee payment vouchers</p>
        </motion.div>

        {!selectedVoucher ? (
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {mockFeeVouchers.map((voucher, idx) => (
              <motion.div key={voucher.id} variants={itemVariants}>
                <Card className="shadow-sm border-emerald-500/30 bg-gradient-to-br from-slate-900/50 to-slate-800/50 hover:shadow-lg hover:shadow-emerald-500/20 transition-all cursor-pointer overflow-hidden relative group">
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-emerald-500/0 via-emerald-500/10 to-teal-500/0 opacity-0 group-hover:opacity-100 transition-opacity"
                  />
                  <CardContent className="pt-6 relative z-10">
                    <div className="space-y-3">
                      <div>
                        <p className="text-xs text-emerald-400 font-semibold mb-1">VOUCHER ID</p>
                        <p className="text-sm font-mono text-emerald-300">{voucher.voucherId}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Description</p>
                        <p className="font-medium">{voucher.description}</p>
                      </div>
                      <div className="py-3 border-t border-b border-emerald-500/20">
                        <p className="text-xs text-emerald-400 font-semibold mb-2">AMOUNT DUE</p>
                        <p className="text-2xl font-bold text-emerald-300">${voucher.amount}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Due Date</p>
                        <p className="font-medium text-orange-400">{voucher.dueDate}</p>
                      </div>
                      <Button
                        onClick={() => setSelectedVoucher(voucher)}
                        className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 mt-4"
                        data-testid={`button-view-voucher-${voucher.id}`}
                      >
                        Generate Voucher
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
          >
            <Card className="shadow-xl border-emerald-500/50 bg-gradient-to-br from-slate-900 to-slate-800 overflow-hidden">
              <CardHeader className="bg-gradient-to-r from-emerald-600 to-teal-600 pb-8">
                <motion.div
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <div className="text-center">
                    <p className="text-emerald-100 text-sm font-bold mb-2">FEE PAYMENT VOUCHER</p>
                    <p className="text-white/80 text-xs">University of Excellence - Finance Department</p>
                  </div>
                </motion.div>
              </CardHeader>
              <CardContent className="p-8">
                <div id="fee-voucher" className="space-y-6 text-foreground">
                  {/* Voucher Header */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="border-b border-emerald-500/30 pb-4"
                  >
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-xs text-emerald-400 font-semibold">VOUCHER NUMBER</p>
                        <p className="text-lg font-mono font-bold text-emerald-300">{selectedVoucher.voucherId}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-emerald-400 font-semibold">SEMESTER</p>
                        <p className="text-lg font-bold">{selectedVoucher.semester}</p>
                      </div>
                    </div>
                  </motion.div>

                  {/* Student Info */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="border-b border-emerald-500/30 pb-4"
                  >
                    <p className="text-xs text-emerald-400 font-semibold mb-3">STUDENT INFORMATION</p>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Name</p>
                        <p className="font-semibold">{user.fullName}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Student ID</p>
                        <p className="font-mono font-semibold">{user.id}</p>
                      </div>
                    </div>
                  </motion.div>

                  {/* Fee Details */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="space-y-4 bg-gradient-to-r from-emerald-500/10 to-teal-500/10 border border-emerald-500/30 rounded-lg p-6"
                  >
                    <div>
                      <p className="text-xs text-emerald-400 font-semibold mb-2">FEE DESCRIPTION</p>
                      <p className="text-lg font-semibold">{selectedVoucher.description}</p>
                    </div>
                    <div className="border-b border-emerald-500/20 pb-4"></div>
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Amount Due</p>
                        <div className="flex items-center gap-2">
                          <DollarSign className="h-5 w-5 text-emerald-400" />
                          <p className="text-3xl font-bold text-emerald-300">{selectedVoucher.amount}</p>
                        </div>
                      </div>
                      <Badge className="bg-amber-500/80 text-white text-base px-4 py-2">UNPAID</Badge>
                    </div>
                  </motion.div>

                  {/* Payment Instructions */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="space-y-3 bg-slate-900/50 border border-emerald-500/20 rounded-lg p-4"
                  >
                    <p className="text-xs text-emerald-400 font-semibold">📋 PAYMENT INSTRUCTIONS</p>
                    <div className="text-xs text-muted-foreground space-y-2">
                      <p><span className="text-emerald-400 font-semibold">Due Date:</span> {selectedVoucher.dueDate}</p>
                      <p><span className="text-emerald-400 font-semibold">Payment Methods:</span> Credit Card, Debit Card, Bank Transfer</p>
                      <p><span className="text-emerald-400 font-semibold">Reference ID:</span> Use Voucher Number for payment</p>
                      <p><span className="text-emerald-400 font-semibold">Late Payment:</span> 5% penalty after due date</p>
                    </div>
                  </motion.div>

                  {/* Bank Details (Example) */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7 }}
                    className="border-t border-emerald-500/30 pt-4"
                  >
                    <p className="text-xs text-emerald-400 font-semibold mb-3">🏦 BANK TRANSFER DETAILS</p>
                    <div className="grid grid-cols-2 gap-4 text-sm bg-slate-900/50 p-3 rounded">
                      <div>
                        <p className="text-xs text-muted-foreground">Account Name</p>
                        <p className="font-semibold">University Finance</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Account Number</p>
                        <p className="font-mono font-semibold">9876543210</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Bank Code</p>
                        <p className="font-mono font-semibold">SWIFT: UNVBINXX</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Branch</p>
                        <p className="font-semibold">Main Campus</p>
                      </div>
                    </div>
                  </motion.div>

                  {/* Footer */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 }}
                    className="text-center text-xs text-muted-foreground pt-4 border-t border-emerald-500/30"
                  >
                    <p>Generated on {new Date().toLocaleDateString()} at {new Date().toLocaleTimeString()}</p>
                    <p className="mt-1">This voucher is valid for 30 days from the date of generation</p>
                  </motion.div>
                </div>
              </CardContent>

              <motion.div
                className="flex gap-3 p-6 border-t border-emerald-500/20 bg-slate-900/50"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.9 }}
              >
                <Button
                  onClick={handleDownloadVoucher}
                  className="flex-1 bg-emerald-600 hover:bg-emerald-700 gap-2"
                  data-testid="button-download-voucher"
                >
                  <Download className="h-4 w-4" />
                  Download & Print
                </Button>
                <Button
                  onClick={() => setSelectedVoucher(null)}
                  variant="outline"
                  className="flex-1 border-emerald-500/30 hover:bg-emerald-500/10"
                >
                  Back
                </Button>
              </motion.div>
            </Card>
          </motion.div>
        )}
      </motion.div>
    </Layout>
  );
}
