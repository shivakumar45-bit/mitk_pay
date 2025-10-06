import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Calendar, TrendingUp, Download } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

interface Order {
  id: string;
  created_at: string;
  record_books: number;
  assignment_books: number;
  total_amount: number;
  payment_status: string;
  transaction_id: string;
  payment_method: string;
}

interface PaymentsHistoryPageProps {
  user: any;
}

export const PaymentsHistoryPage = ({ user }: PaymentsHistoryPageProps) => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const { data, error } = await supabase
        .from("orders")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });

      if (error) throw error;
      setOrders(data || []);
    } catch (error) {
      toast.error("Failed to load payment history");
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-success/20 text-success border-2 border-success/40";
      case "pending":
        return "bg-accent/20 text-accent border-2 border-accent/40";
      case "failed":
        return "bg-danger/20 text-danger border-2 border-danger/40";
      default:
        return "bg-muted/20 text-muted-foreground border-2 border-muted";
    }
  };

  const getStatusIcon = (status: string) => {
    return status === "completed" ? "✓" : status === "failed" ? "✗" : "●";
  };

  const totalSpent = orders.reduce((sum, order) => sum + Number(order.total_amount), 0);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground">Loading payments...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Stats Cards */}
      <div className="grid md:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Card className="glass-card smooth-transition hover:shadow-xl overflow-hidden relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full blur-3xl" />
            <CardContent className="p-6 relative">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                  <TrendingUp className="h-5 w-5 text-white" />
                </div>
                <p className="text-sm text-muted-foreground">Total Spent</p>
              </div>
              <p className="text-3xl font-bold gradient-text">₹{totalSpent}</p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
        >
          <Card className="glass-card smooth-transition hover:shadow-xl overflow-hidden relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-accent/20 to-success/20 rounded-full blur-3xl" />
            <CardContent className="p-6 relative">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent to-success flex items-center justify-center">
                  <Calendar className="h-5 w-5 text-white" />
                </div>
                <p className="text-sm text-muted-foreground">Total Orders</p>
              </div>
              <p className="text-3xl font-bold gradient-text">{orders.length}</p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <Card className="glass-card smooth-transition hover:shadow-xl overflow-hidden relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-success/20 to-primary/20 rounded-full blur-3xl" />
            <CardContent className="p-6 relative">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-success to-primary flex items-center justify-center">
                  <Download className="h-5 w-5 text-white" />
                </div>
                <p className="text-sm text-muted-foreground">Books Ordered</p>
              </div>
              <p className="text-3xl font-bold gradient-text">
                {orders.reduce((sum, o) => sum + o.record_books + o.assignment_books, 0)}
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Transactions List */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
      >
        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="text-2xl gradient-text">Transaction History</CardTitle>
          </CardHeader>
          <CardContent>
            {orders.length === 0 ? (
              <div className="text-center py-12">
                <div className="w-20 h-20 rounded-full bg-muted/50 flex items-center justify-center mx-auto mb-4">
                  <Calendar className="h-10 w-10 text-muted-foreground" />
                </div>
                <p className="text-lg font-medium mb-2">No transactions yet</p>
                <p className="text-muted-foreground">Your payment history will appear here</p>
              </div>
            ) : (
              <div className="space-y-4">
                {orders.map((order, index) => (
                  <motion.div
                    key={order.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="p-6 rounded-xl glass-card smooth-transition hover:shadow-xl border border-border/50"
                  >
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="flex-1 space-y-2">
                        <div className="flex items-center gap-3 flex-wrap">
                          <Badge className={`${getStatusBadge(order.payment_status)} px-4 py-1.5 rounded-full font-bold text-sm uppercase tracking-wide`}>
                            {getStatusIcon(order.payment_status)} {order.payment_status}
                          </Badge>
                          <span className="text-sm text-muted-foreground">
                            {new Date(order.created_at).toLocaleDateString("en-IN", {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                            })}
                          </span>
                        </div>
                        
                        <div className="space-y-1">
                          {order.record_books > 0 && (
                            <p className="text-sm">
                              <span className="font-medium">Record Books:</span> {order.record_books}
                            </p>
                          )}
                          {order.assignment_books > 0 && (
                            <p className="text-sm">
                              <span className="font-medium">Assignment Books:</span> {order.assignment_books}
                            </p>
                          )}
                          <p className="text-xs text-muted-foreground">
                            TXN ID: {order.transaction_id}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <p className="text-2xl font-bold gradient-text">₹{order.total_amount}</p>
                          <p className="text-xs text-muted-foreground">{order.payment_method}</p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
};
