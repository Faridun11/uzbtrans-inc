import * as React from "react";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import Typography from "@mui/material/Typography";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { motion } from "framer-motion";
import styles from "./DriverQuseon.module.scss";

const fadeInUp = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function AccordionUsage() {
    return (
        <div className={styles.all}>
            <div className={styles.all__wrapper}>
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    variants={fadeInUp}
                >
                    <Accordion>
                        <AccordionSummary
                            expandIcon={<ExpandMoreIcon />}
                            aria-controls="panel1-content"
                            id="panel1-header"
                        >
                            <Typography component="span">
                                <h2>What type of driver’s license do I need?</h2>
                            </Typography>
                        </AccordionSummary>
                        <AccordionDetails>
                            <p>
                                At UZB TRANS INC, drivers are required to have a valid
                                Commercial Driver’s License (CDL) issued in the United States.
                                For operating tractor-trailers and heavy trucks across state
                                lines, a Class A CDL is required.
                            </p>
                        </AccordionDetails>
                    </Accordion>
                </motion.div>

                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    variants={fadeInUp}
                >
                    <Accordion defaultExpanded>
                        <AccordionSummary
                            expandIcon={<ExpandMoreIcon />}
                            aria-controls="panel2-content"
                            id="panel2-header"
                        >
                            <Typography component="span">
                                <h2>Do you hire drivers with no experience?</h2>
                            </Typography>
                        </AccordionSummary>
                        <AccordionDetails>
                            <p>
                                At UZB TRANS INC, we require all applicants to have prior
                                driving experience with commercial vehicles. Safety and
                                professionalism are our top priorities, and we look for drivers
                                who are already familiar with DOT regulations, hours-of-service
                                rules, and handling of heavy equipment.
                            </p>
                        </AccordionDetails>
                    </Accordion>
                </motion.div>

                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    variants={fadeInUp}
                >
                    <Accordion>
                        <AccordionSummary
                            expandIcon={<ExpandMoreIcon />}
                            aria-controls="panel4-content"
                            id="panel2-header"
                        >
                            <Typography component="span">
                                <h2>Do you provide training or support?</h2>
                            </Typography>
                        </AccordionSummary>
                        <AccordionDetails>
                            <p>
                                Yes! At UZB TRANS INC, we believe that strong drivers build a
                                strong company. That’s why we provide ongoing training and full
                                support even for experienced drivers.
                            </p>
                        </AccordionDetails>
                        <AccordionDetails>
                            <p>
                                Every time new laws or DOT regulations are introduced, we make
                                sure our drivers are informed and trained.
                            </p>
                        </AccordionDetails>
                        <AccordionDetails>
                            <p>
                                During the hiring process, even experienced drivers receive
                                orientation and safety refreshers.
                            </p>
                        </AccordionDetails>
                        <AccordionDetails>
                            <p>
                                On the road, our 24/7 support team is always available to help
                                with load issues, compliance questions, or any unexpected
                                challenges.
                            </p>
                        </AccordionDetails>
                        <AccordionDetails>
                            <p>
                                We stand by our drivers every step of the way—because your
                                success and safety are our top priority.
                            </p>
                        </AccordionDetails>
                    </Accordion>
                </motion.div>

                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    variants={fadeInUp}
                >
                    <Accordion defaultExpanded>
                        <AccordionSummary
                            expandIcon={<ExpandMoreIcon />}
                            aria-controls="panel3-content"
                            id="panel3-header"
                        >
                            <Typography component="span">
                                <h2>How is salary calculated?</h2>
                            </Typography>
                        </AccordionSummary>
                        <AccordionDetails>
                            <p>
                                At UZB TRANS INC, we ensure our drivers are paid fairly,
                                transparently, and on time. Your earnings depend on several
                                factors designed to reward your experience, performance, and
                                commitment. Below is a detailed breakdown.
                            </p>
                        </AccordionDetails>
                    </Accordion>
                </motion.div>
            </div>
        </div>
    );
}
