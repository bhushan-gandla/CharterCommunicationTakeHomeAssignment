import { useEffect, useState } from "react";
import { calculateRewardsByCustomer } from "./utils/rewardCalculator";
import type { Transaction } from "./models/transactions.model";
import {
  Container,
  Typography,
  Select,
  MenuItem,
  Button,
  Card,
  CardContent,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Stack,
  FormControl,
  InputLabel,
} from "@mui/material";

function App() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [selectedUser, setSelectedUser] = useState("");
  const [rewards, setRewards] = useState<any>(null);

  useEffect(() => {
    fetch("src/assets/mock-data.json")
      .then((res) => res.json())
      .then((data) => {
        setTransactions(data);
      })
      .catch(() => console.log("error loading data"));
  }, []);

  const users = Array.from(
    new Map(
      transactions.map((t) => [
        t.customerId,
        {
          customerId: t.customerId,
          customerName: t.customerName,
        },
      ])
    ).values()
  );

  function handleCalculate() {
    if (!selectedUser) return;
    const result = calculateRewardsByCustomer(transactions, selectedUser);
    setRewards(result);
  }

  function handleReset() {
    setSelectedUser("");
    setRewards(null);
  }

  const selectedCustomer = users.find((user) => user.customerId === selectedUser);

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h4" fontWeight={700} gutterBottom>
        Rewards Program
      </Typography>

      <Paper variant="outlined" sx={{ p: 3, mb: 4 }}>
        <Typography variant="body1" color="text.secondary" gutterBottom>
          Select a customer to calculate rewards
        </Typography>
        <Stack direction="row" spacing={2} alignItems="center">
          <FormControl size="small" sx={{ minWidth: 220 }}>
            <InputLabel>Customer</InputLabel>
            <Select
              value={selectedUser}
              label="Customer"
              onChange={(e) => setSelectedUser(e.target.value)}
            >
              <MenuItem value="">
                <em>Select customer</em>
              </MenuItem>
              {users.map((user) => (
                <MenuItem key={user.customerId} value={user.customerId}>
                  {user.customerName}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <Button
            variant="contained"
            onClick={handleCalculate}
            disabled={!selectedUser}
          >
            Calculate
          </Button>

          <Button variant="outlined" onClick={handleReset}>
            Reset
          </Button>
        </Stack>
      </Paper>

      {!rewards ? (
        <div>
         
          <Stack direction="row" spacing={2} sx={{ mb: 4 }}>
            <RewardCard label="Total" value="-" />
            <RewardCard label="Month 1" value="-" />
            <RewardCard label="Month 2" value="-" />
            <RewardCard label="Month 3" value="-" />
          </Stack>
        </div>
      ) : (
        <div>
          <Typography variant="body1" gutterBottom>
            Showing rewards for:{" "}
            <strong>
              {selectedCustomer?.customerName} ({selectedUser})
            </strong>
          </Typography>
          <Stack direction="row" spacing={2} sx={{ mb: 4 }}>
            <RewardCard label="Total" value={rewards.totalRewards} highlight />
            {Object.entries(rewards.rewardsByMonth).map(([month, value]) => (
              <RewardCard key={month} label={month} value={value as number} />
            ))}
          </Stack>
        </div>
      )}

      <Typography variant="h6" fontWeight={600} gutterBottom>
        Transaction History (for last three months)
      </Typography>
      <TableContainer component={Paper} variant="outlined">
        <Table size="small">
          <TableHead>
            <TableRow sx={{ bgcolor: "grey.100" }}>
              <TableCell><strong>Customer ID</strong></TableCell>
              <TableCell><strong>Customer</strong></TableCell>
              <TableCell align="right"><strong>Amount</strong></TableCell>
              <TableCell><strong>Origin</strong></TableCell>
              <TableCell><strong>Timestamp</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {transactions.map((t, i) => (
              <TableRow key={i} hover>
                <TableCell>{t.customerId}</TableCell>
                <TableCell>{t.customerName}</TableCell>
                <TableCell align="right">${t.transactionAmount}</TableCell>
                <TableCell>{t.transactionOrigin}</TableCell>
                <TableCell>
                  {new Date(t.transactionTimeStamp).toLocaleString("en-US", {
                    timeZone: "UTC",
                  })}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Container>
  );
}

function RewardCard({
  label,
  value,
  highlight,
}: {
  label: string;
  value: string | number;
  highlight?: boolean;
}) {
  return (
    <Card
      variant="outlined"
      sx={{
        minWidth: 120,
        bgcolor: highlight ? "primary.main" : "background.paper",
        color: highlight ? "primary.contrastText" : "text.primary",
      }}
    >
      <CardContent>
        <Typography variant="caption" color={highlight ? "inherit" : "text.secondary"}>
          {label}
        </Typography>
        <Typography variant="h5" fontWeight={600}>
          {value}
        </Typography>
      </CardContent>
    </Card>
  );
}

export default App;