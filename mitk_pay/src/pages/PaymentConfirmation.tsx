import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, CheckCircle, Download, Printer } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

const PaymentConfirmation = () => {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState<any>(null);
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrderDetails();
  }, [orderId]);

  const fetchOrderDetails = async () => {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        navigate("/auth");
        return;
      }

      const { data: orderData, error: orderError } = await supabase
        .from("orders")
        .select("*")
        .eq("id", orderId)
        .eq("user_id", session.user.id)
        .single();

      if (orderError || !orderData) {
        toast.error("Order not found");
        navigate("/dashboard");
        return;
      }

      const { data: profileData } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", session.user.id)
        .single();

      setOrder(orderData);
      setProfile(profileData);
    } catch (error) {
      toast.error("Failed to load order details");
      navigate("/dashboard");
    } finally {
      setLoading(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-background to-muted/20 flex items-center justify-center">
        <p>Loading...</p>
      </div>
    );
  }

  if (!order || !profile) {
    return null;
  }

  const formattedDate = new Date(order.created_at).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const formattedTime = new Date(order.created_at).toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <nav className="sticky top-0 z-50 w-full border-b border-border bg-card/95 backdrop-blur print:hidden">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <BookOpen className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold text-foreground">MITK Portal</span>
          </div>
          <Link to="/dashboard">
            <Button variant="outline">Back to Dashboard</Button>
          </Link>
        </div>
      </nav>

      <main className="container py-12 max-w-2xl">
        <div className="text-center mb-8">
          <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
          <h1 className="text-3xl font-bold text-foreground mb-2">
            ✅ Payment Successful!
          </h1>
          <p className="text-muted-foreground">
            Your order has been confirmed
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Payment Slip</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-muted-foreground">Transaction ID:</p>
                <p className="font-semibold">{order.transaction_id}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Payment Method:</p>
                <p className="font-semibold">{order.payment_method}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Student Name:</p>
                <p className="font-semibold">{profile.full_name}</p>
              </div>
              <div>
                <p className="text-muted-foreground">USN:</p>
                <p className="font-semibold">{profile.usn}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Date:</p>
                <p className="font-semibold">{formattedDate}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Time:</p>
                <p className="font-semibold">{formattedTime}</p>
              </div>
            </div>

            <div className="border-t pt-4">
              <p className="font-semibold mb-3">Order Details:</p>
              <div className="space-y-2">
                {order.record_books > 0 && (
                  <div className="flex justify-between text-sm">
                    <span>Record Books ({order.record_books})</span>
                    <span>₹{order.record_books * 85}</span>
                  </div>
                )}
                {order.assignment_books > 0 && (
                  <div className="flex justify-between text-sm">
                    <span>Assignment Books ({order.assignment_books})</span>
                    <span>₹{order.assignment_books * 28}</span>
                  </div>
                )}
              </div>
            </div>

            <div className="border-t pt-4">
              <div className="flex justify-between text-lg font-bold">
                <span>Total Amount Paid:</span>
                <span className="text-primary">₹{order.total_amount}</span>
              </div>
            </div>

            <div className="flex gap-4 pt-4 print:hidden">
              <Button onClick={handlePrint} className="flex-1 gap-2">
                <Printer className="h-4 w-4" />
                Print Slip
              </Button>
              <Button variant="outline" className="flex-1 gap-2">
                <Download className="h-4 w-4" />
                Download PDF
              </Button>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default PaymentConfirmation;
