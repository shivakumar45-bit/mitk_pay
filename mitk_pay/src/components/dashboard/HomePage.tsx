import { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Minus, ShoppingCart, CreditCard, Smartphone, DollarSign, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useNavigate } from "react-router-dom";

interface HomePageProps {
  user: any;
  profile: any;
}

const RECORD_BOOK_PRICE = 85;
const ASSIGNMENT_BOOK_PRICE = 28;

export const HomePage = ({ user, profile }: HomePageProps) => {
  const navigate = useNavigate();
  const [recordBooks, setRecordBooks] = useState(0);
  const [assignmentBooks, setAssignmentBooks] = useState(0);
  const [paymentDialogOpen, setPaymentDialogOpen] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<string | null>(null);
  const [paymentSlipOpen, setPaymentSlipOpen] = useState(false);
  const [orderData, setOrderData] = useState<any>(null);

  const totalAmount = recordBooks * RECORD_BOOK_PRICE + assignmentBooks * ASSIGNMENT_BOOK_PRICE;

  const handlePaymentSelect = (method: string) => {
    setPaymentMethod(method);
  };

  const handlePaymentConfirm = async () => {
    if (!paymentMethod) {
      toast.error("Please select a payment method");
      return;
    }

    try {
      const transactionId = `TXN${Date.now()}`;
      const paymentDate = new Date().toISOString();

      const { data: order, error } = await supabase
        .from("orders")
        .insert([
          {
            user_id: user.id,
            record_books: recordBooks,
            assignment_books: assignmentBooks,
            total_amount: totalAmount,
            payment_status: "completed",
            transaction_id: transactionId,
            payment_method: paymentMethod,
          },
        ])
        .select()
        .single();

      if (error) {
        toast.error("Failed to create order");
        return;
      }

      setOrderData({
        ...order,
        paymentDate,
        userName: profile?.full_name,
        usn: profile?.usn,
      });

      setPaymentDialogOpen(false);
      setPaymentSlipOpen(true);
      toast.success("Payment successful!");
      
      // Reset quantities
      setRecordBooks(0);
      setAssignmentBooks(0);
      setPaymentMethod(null);
    } catch (error) {
      toast.error("Payment failed. Please try again.");
    }
  };

  const handleProceedToPay = () => {
    if (totalAmount === 0) {
      toast.error("Please select at least one book");
      return;
    }
    setPaymentDialogOpen(true);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Welcome Section */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center space-y-4"
      >
        <h1 className="text-5xl font-bold gradient-text">
          Welcome to MITK Bookstore 📚
        </h1>
        <p className="text-xl text-muted-foreground">
          Hello, {profile?.full_name}! Order your academic materials below.
        </p>
      </motion.div>

      {/* Book Cards */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Record Book Card */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <Card className="glass-card smooth-transition hover:shadow-2xl hover:-translate-y-1 overflow-hidden relative">
            <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full blur-3xl" />
            <CardContent className="p-8 relative">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h3 className="text-2xl font-bold mb-2">Record Book</h3>
                  <p className="text-muted-foreground">Professional lab notebook</p>
                </div>
                <div className="px-4 py-2 rounded-xl bg-gradient-to-r from-primary to-accent text-white font-bold text-lg glow-effect">
                  ₹{RECORD_BOOK_PRICE}
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-center gap-4 py-6">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setRecordBooks(Math.max(0, recordBooks - 1))}
                    className="w-12 h-12 rounded-xl bg-muted/50 hover:bg-muted text-foreground flex items-center justify-center shadow-md hover:shadow-lg smooth-transition border border-border"
                  >
                    <Minus className="h-5 w-5" />
                  </motion.button>
                  
                  <div className="w-24 h-16 rounded-xl glass-card flex items-center justify-center">
                    <span className="text-3xl font-bold gradient-text">{recordBooks}</span>
                  </div>
                  
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setRecordBooks(recordBooks + 1)}
                    className="w-12 h-12 rounded-xl bg-gradient-to-br from-success to-success/80 text-white flex items-center justify-center shadow-lg hover:shadow-xl smooth-transition glow-effect"
                    style={{ 
                      boxShadow: '0 0 20px hsl(142 76% 50% / 0.4), 0 4px 12px rgba(0,0,0,0.2)' 
                    }}
                  >
                    <Plus className="h-5 w-5" />
                  </motion.button>
                </div>
                
                {recordBooks > 0 && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center p-3 rounded-xl bg-primary/10 border border-primary/20"
                  >
                    <p className="text-sm font-medium">
                      Subtotal: <span className="text-primary font-bold">₹{recordBooks * RECORD_BOOK_PRICE}</span>
                    </p>
                  </motion.div>
                )}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Assignment Book Card */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <Card className="glass-card smooth-transition hover:shadow-2xl hover:-translate-y-1 overflow-hidden relative">
            <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-accent/20 to-primary/20 rounded-full blur-3xl" />
            <CardContent className="p-8 relative">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h3 className="text-2xl font-bold mb-2">Assignment Book</h3>
                  <p className="text-muted-foreground">Quality coursework notebook</p>
                </div>
                <div className="px-4 py-2 rounded-xl bg-gradient-to-r from-accent to-primary text-white font-bold text-lg glow-effect">
                  ₹{ASSIGNMENT_BOOK_PRICE}
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-center gap-4 py-6">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setAssignmentBooks(Math.max(0, assignmentBooks - 1))}
                    className="w-12 h-12 rounded-xl bg-muted/50 hover:bg-muted text-foreground flex items-center justify-center shadow-md hover:shadow-lg smooth-transition border border-border"
                  >
                    <Minus className="h-5 w-5" />
                  </motion.button>
                  
                  <div className="w-24 h-16 rounded-xl glass-card flex items-center justify-center">
                    <span className="text-3xl font-bold gradient-text">{assignmentBooks}</span>
                  </div>
                  
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setAssignmentBooks(assignmentBooks + 1)}
                    className="w-12 h-12 rounded-xl bg-gradient-to-br from-success to-success/80 text-white flex items-center justify-center shadow-lg hover:shadow-xl smooth-transition glow-effect"
                    style={{ 
                      boxShadow: '0 0 20px hsl(142 76% 50% / 0.4), 0 4px 12px rgba(0,0,0,0.2)' 
                    }}
                  >
                    <Plus className="h-5 w-5" />
                  </motion.button>
                </div>
                
                {assignmentBooks > 0 && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center p-3 rounded-xl bg-accent/10 border border-accent/20"
                  >
                    <p className="text-sm font-medium">
                      Subtotal: <span className="text-accent font-bold">₹{assignmentBooks * ASSIGNMENT_BOOK_PRICE}</span>
                    </p>
                  </motion.div>
                )}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Order Summary */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.5 }}
      >
        <Card className="glass-card max-w-md mx-auto overflow-hidden relative">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10" />
          <CardContent className="p-8 relative">
            <h3 className="text-2xl font-bold mb-6 text-center gradient-text">Order Summary</h3>
            
            <div className="space-y-4 mb-6">
              {recordBooks > 0 && (
                <div className="flex justify-between items-center p-3 rounded-xl bg-background/50">
                  <span className="text-sm">Record Books × {recordBooks}</span>
                  <span className="font-bold">₹{recordBooks * RECORD_BOOK_PRICE}</span>
                </div>
              )}
              {assignmentBooks > 0 && (
                <div className="flex justify-between items-center p-3 rounded-xl bg-background/50">
                  <span className="text-sm">Assignment Books × {assignmentBooks}</span>
                  <span className="font-bold">₹{assignmentBooks * ASSIGNMENT_BOOK_PRICE}</span>
                </div>
              )}
              
              <div className="border-t pt-4 mt-4">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-bold">Total Amount</span>
                  <span className="text-2xl font-bold gradient-text">₹{totalAmount}</span>
                </div>
              </div>
            </div>

            <Button
              onClick={handleProceedToPay}
              disabled={totalAmount === 0}
              size="lg"
              className="w-full bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-white font-bold text-lg h-14 rounded-xl glow-effect smooth-transition"
            >
              <ShoppingCart className="mr-2 h-5 w-5" />
              Proceed to Pay ₹{totalAmount}
            </Button>
          </CardContent>
        </Card>
      </motion.div>

      {/* Payment Method Dialog */}
      <Dialog open={paymentDialogOpen} onOpenChange={setPaymentDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold gradient-text">Select Payment Method</DialogTitle>
            <DialogDescription>
              Choose your preferred payment method to complete the order
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-3 py-4">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handlePaymentSelect("UPI")}
              className={`w-full p-4 rounded-xl border-2 smooth-transition flex items-center gap-4 ${
                paymentMethod === "UPI"
                  ? "border-primary bg-primary/10 shadow-lg"
                  : "border-border hover:border-primary/50 bg-background"
              }`}
            >
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <Smartphone className="h-6 w-6 text-white" />
              </div>
              <div className="text-left flex-1">
                <p className="font-bold">UPI Payment</p>
                <p className="text-sm text-muted-foreground">Pay via Google Pay, PhonePe, Paytm</p>
              </div>
              {paymentMethod === "UPI" && <CheckCircle className="h-6 w-6 text-primary" />}
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handlePaymentSelect("Card")}
              className={`w-full p-4 rounded-xl border-2 smooth-transition flex items-center gap-4 ${
                paymentMethod === "Card"
                  ? "border-primary bg-primary/10 shadow-lg"
                  : "border-border hover:border-primary/50 bg-background"
              }`}
            >
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-accent to-primary flex items-center justify-center">
                <CreditCard className="h-6 w-6 text-white" />
              </div>
              <div className="text-left flex-1">
                <p className="font-bold">Credit/Debit Card</p>
                <p className="text-sm text-muted-foreground">Visa, MasterCard, Rupay</p>
              </div>
              {paymentMethod === "Card" && <CheckCircle className="h-6 w-6 text-primary" />}
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handlePaymentSelect("Wallet")}
              className={`w-full p-4 rounded-xl border-2 smooth-transition flex items-center gap-4 ${
                paymentMethod === "Wallet"
                  ? "border-primary bg-primary/10 shadow-lg"
                  : "border-border hover:border-primary/50 bg-background"
              }`}
            >
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <DollarSign className="h-6 w-6 text-white" />
              </div>
              <div className="text-left flex-1">
                <p className="font-bold">Digital Wallet</p>
                <p className="text-sm text-muted-foreground">Amazon Pay, Mobikwik</p>
              </div>
              {paymentMethod === "Wallet" && <CheckCircle className="h-6 w-6 text-primary" />}
            </motion.button>
          </div>

          <Button
            onClick={handlePaymentConfirm}
            disabled={!paymentMethod}
            size="lg"
            className="w-full bg-gradient-to-r from-success to-success/80 hover:from-success/90 hover:to-success/70 text-white font-bold rounded-xl smooth-transition"
          >
            Confirm Payment of ₹{totalAmount}
          </Button>
        </DialogContent>
      </Dialog>

      {/* Payment Slip Dialog */}
      <Dialog open={paymentSlipOpen} onOpenChange={setPaymentSlipOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold gradient-text text-center">Payment Successful! 🎉</DialogTitle>
            <DialogDescription className="text-center">
              Your order has been confirmed. Here's your digital receipt.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <Card className="glass-card overflow-hidden">
              <CardContent className="p-6 space-y-4">
                <div className="flex justify-between items-center pb-4 border-b">
                  <span className="text-sm text-muted-foreground">Transaction ID</span>
                  <span className="font-mono font-bold">{orderData?.transaction_id}</span>
                </div>

                <div className="flex justify-between items-center pb-4 border-b">
                  <span className="text-sm text-muted-foreground">Student Name</span>
                  <span className="font-bold">{orderData?.userName}</span>
                </div>

                <div className="flex justify-between items-center pb-4 border-b">
                  <span className="text-sm text-muted-foreground">USN</span>
                  <span className="font-bold">{orderData?.usn}</span>
                </div>

                <div className="space-y-2 pb-4 border-b">
                  <p className="text-sm text-muted-foreground mb-2">Items Ordered:</p>
                  {orderData?.record_books > 0 && (
                    <div className="flex justify-between">
                      <span className="text-sm">Record Books × {orderData.record_books}</span>
                      <span className="font-semibold">₹{orderData.record_books * RECORD_BOOK_PRICE}</span>
                    </div>
                  )}
                  {orderData?.assignment_books > 0 && (
                    <div className="flex justify-between">
                      <span className="text-sm">Assignment Books × {orderData.assignment_books}</span>
                      <span className="font-semibold">₹{orderData.assignment_books * ASSIGNMENT_BOOK_PRICE}</span>
                    </div>
                  )}
                </div>

                <div className="flex justify-between items-center pb-4 border-b">
                  <span className="text-sm text-muted-foreground">Payment Method</span>
                  <span className="font-bold">{orderData?.payment_method}</span>
                </div>

                <div className="flex justify-between items-center pb-4 border-b">
                  <span className="text-sm text-muted-foreground">Payment Date</span>
                  <span className="font-bold">
                    {orderData?.paymentDate && new Date(orderData.paymentDate).toLocaleString()}
                  </span>
                </div>

                <div className="flex justify-between items-center pt-2">
                  <span className="text-lg font-bold">Total Amount</span>
                  <span className="text-2xl font-bold gradient-text">₹{orderData?.total_amount}</span>
                </div>

                <div className="mt-4 p-3 rounded-xl bg-success/10 border border-success/20 text-center">
                  <p className="text-sm font-medium text-success">✓ Payment Completed Successfully</p>
                </div>
              </CardContent>
            </Card>
          </div>

          <Button
            onClick={() => setPaymentSlipOpen(false)}
            variant="outline"
            className="w-full rounded-xl smooth-transition"
          >
            Close
          </Button>
        </DialogContent>
      </Dialog>
    </div>
  );
};
