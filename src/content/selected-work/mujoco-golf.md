---
title: "MuJoCo Golf Swing AI"
sub-title: "Independent Project"
date: "2026-05-15"
description: "A physics-based, two-arm biomechanical golf-swing simulation with a reinforcement-learning residual controller."
external_url: "https://github.com/zachhuang6-design/mujoco-golf-ai"
tags: ["Reinforcement Learning", "MuJoCo", "Simulation", "Physical AI"]
---

I built a [MuJoCo](https://mujoco.org/) golf-swing system that grew from a two-joint proof-of-contact prototype into a **16-controlled-DOF** model with two torso degrees of freedom and seven for each arm. The official [MuJoCo documentation](https://mujoco.readthedocs.io/en/stable/) is available for quick reference.

## Building the system

The project includes a free-body golf ball and tee, training and evaluation infrastructure, and a reinforcement-learning residual controller. I selected the final checkpoint at **1.725M simulation timesteps**, approximately 958 full swing episodes.

I increased model complexity through five stages: two-joint torque control, three-joint PD control, a seven-DOF biomechanical arm, a 15-DOF inverse-kinematics bridge, and the final 16-DOF residual-control system.

## Results

- Reduced post-impact lateral error by **73.2%**.
- Increased maximum ball height by **84.9%**.
- Increased evaluation-window carry distance by **26.9%**.
- Improved target-line factor from **0.004 to 0.783**.
- Achieved a best saved-model reward of **3277.84**.

Pose-tracking error increased about 3.8% even as ball flight became dramatically straighter and higher. That tradeoff exposed the difference between optimizing a proxy motion objective and optimizing the true downstream task.
