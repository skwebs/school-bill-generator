"use client";

import {
  AppBar,
  Avatar,
  Box,
  Card,
  CardContent,
  Chip,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Stack,
  Toolbar,
  Typography,
} from "@mui/material";
import DashboardRoundedIcon from "@mui/icons-material/DashboardRounded";
import GroupsRoundedIcon from "@mui/icons-material/GroupsRounded";
import SchoolRoundedIcon from "@mui/icons-material/SchoolRounded";
import PaymentsRoundedIcon from "@mui/icons-material/PaymentsRounded";
import AssessmentRoundedIcon from "@mui/icons-material/AssessmentRounded";
import SettingsRoundedIcon from "@mui/icons-material/SettingsRounded";
import MenuRoundedIcon from "@mui/icons-material/MenuRounded";
import TrendingUpRoundedIcon from "@mui/icons-material/TrendingUpRounded";

const navigation = [
  { label: "Overview", icon: <DashboardRoundedIcon />, active: true },
  { label: "Students", icon: <GroupsRoundedIcon /> },
  { label: "Academics", icon: <SchoolRoundedIcon /> },
  { label: "Fee Management", icon: <PaymentsRoundedIcon /> },
  { label: "Reports", icon: <AssessmentRoundedIcon /> },
  { label: "Settings", icon: <SettingsRoundedIcon /> },
];

const stats = [
  { label: "Total Students", value: "—", note: "Connect database to load" },
  { label: "Active Classes", value: "10", note: "Initial school configuration" },
  { label: "Fee Demand", value: "—", note: "No financial data loaded" },
  { label: "Collections", value: "—", note: "No payment data loaded" },
];

export default function DashboardPage() {
  return (
    <Box className="dashboard-shell">
      <Box component="aside" className="dashboard-sidebar">
        <Stack direction="row" spacing={1.5} alignItems="center" sx={{ px: 1, mb: 4 }}>
          <Avatar sx={{ bgcolor: "primary.main", borderRadius: 2 }}>S</Avatar>
          <Box>
            <Typography fontWeight={800}>School Admin</Typography>
            <Typography variant="caption" color="text.secondary">Administration</Typography>
          </Box>
        </Stack>
        <Typography variant="overline" color="text.secondary" sx={{ px: 1.5 }}>WORKSPACE</Typography>
        <List sx={{ mt: 1 }}>
          {navigation.map((item) => (
            <ListItemButton key={item.label} selected={item.active} sx={{ borderRadius: 2, mb: 0.5 }}>
              <ListItemIcon sx={{ minWidth: 40 }}>{item.icon}</ListItemIcon>
              <ListItemText primary={item.label} primaryTypographyProps={{ fontSize: 14, fontWeight: item.active ? 700 : 500 }} />
            </ListItemButton>
          ))}
        </List>
        <Divider sx={{ my: 2 }} />
        <Box sx={{ px: 1.5 }}>
          <Typography variant="caption" color="text.secondary">CURRENT SESSION</Typography>
          <Typography fontWeight={700} sx={{ mt: 0.5 }}>2026–27</Typography>
        </Box>
      </Box>

      <Box component="main" sx={{ minWidth: 0 }}>
        <AppBar position="static" color="inherit" elevation={0} sx={{ borderBottom: "1px solid #e6e8ef" }}>
          <Toolbar sx={{ gap: 1 }}>
            <IconButton sx={{ display: { md: "none" } }} aria-label="Open navigation"><MenuRoundedIcon /></IconButton>
            <Typography fontWeight={700} sx={{ flexGrow: 1 }}>Overview</Typography>
            <Chip label="Setup preview" color="info" variant="outlined" size="small" />
            <Avatar sx={{ width: 34, height: 34 }}>A</Avatar>
          </Toolbar>
        </AppBar>

        <Box className="dashboard-main">
          <Stack spacing={1} sx={{ mb: 3 }}>
            <Typography variant="h4" fontWeight={800}>School overview</Typography>
            <Typography color="text.secondary">Your administrative workspace. Connect the database to start managing records.</Typography>
          </Stack>

          <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr 1fr", lg: "repeat(4, 1fr)" }, gap: 2 }}>
            {stats.map((stat) => (
              <Card key={stat.label}>
                <CardContent>
                  <Typography variant="body2" color="text.secondary">{stat.label}</Typography>
                  <Typography variant="h4" fontWeight={800} sx={{ my: 1 }}>{stat.value}</Typography>
                  <Typography variant="caption" color="text.secondary">{stat.note}</Typography>
                </CardContent>
              </Card>
            ))}
          </Box>

          <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", lg: "1.4fr 1fr" }, gap: 2, mt: 2 }}>
            <Card>
              <CardContent>
                <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 2 }}>
                  <TrendingUpRoundedIcon color="primary" />
                  <Typography fontWeight={700}>Getting started</Typography>
                </Stack>
                <Stack spacing={2}>
                  {[
                    ["01", "Configure Neon database", "Add DATABASE_URL to your local environment and Vercel."],
                    ["02", "Run database migrations", "Create the academic sessions, classes and student tables."],
                    ["03", "Configure administrator access", "Set up authentication and assign the administrator role."],
                    ["04", "Import student records", "Use the bulk Excel/CSV import workflow."],
                  ].map(([number, title, description]) => (
                    <Stack key={number} direction="row" spacing={2} alignItems="flex-start">
                      <Avatar variant="rounded" sx={{ width: 32, height: 32, bgcolor: "action.hover", color: "text.primary", fontSize: 13 }}>{number}</Avatar>
                      <Box>
                        <Typography fontWeight={700}>{title}</Typography>
                        <Typography variant="body2" color="text.secondary">{description}</Typography>
                      </Box>
                    </Stack>
                  ))}
                </Stack>
              </CardContent>
            </Card>
            <Card>
              <CardContent>
                <Typography fontWeight={700} sx={{ mb: 1 }}>Application status</Typography>
                <Stack spacing={1.5}>
                  <Stack direction="row" justifyContent="space-between"><Typography variant="body2">Frontend</Typography><Chip size="small" color="success" label="Scaffolded" /></Stack>
                  <Stack direction="row" justifyContent="space-between"><Typography variant="body2">Database</Typography><Chip size="small" color="warning" label="Not connected" /></Stack>
                  <Stack direction="row" justifyContent="space-between"><Typography variant="body2">Authentication</Typography><Chip size="small" color="default" label="Pending" /></Stack>
                  <Stack direction="row" justifyContent="space-between"><Typography variant="body2">Student import</Typography><Chip size="small" color="default" label="Pending" /></Stack>
                </Stack>
              </CardContent>
            </Card>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
