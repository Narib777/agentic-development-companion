# Chapter 13: Infrastructure Development
# RunPod Serverless Handler - Stable Diffusion XL
#
# Handles image generation requests on RunPod serverless GPU endpoints.
# Loads the SDXL model on first invocation, generates images from prompts,
# and returns base64-encoded PNG output.

import runpod
from diffusers import StableDiffusionXLPipeline
import torch
import base64
from io import BytesIO

pipe = None

def init():
    global pipe
    pipe = StableDiffusionXLPipeline.from_pretrained(
        "stabilityai/stable-diffusion-xl-base-1.0",
        torch_dtype=torch.float16
    ).to("cuda")

def handler(event):
    if pipe is None:
        init()

    prompt = event["input"]["prompt"]
    negative_prompt = event["input"].get("negative_prompt", "")

    image = pipe(
        prompt=prompt,
        negative_prompt=negative_prompt,
        num_inference_steps=30
    ).images[0]

    buffer = BytesIO()
    image.save(buffer, format="PNG")
    img_str = base64.b64encode(buffer.getvalue()).decode()

    return {"image": img_str}

runpod.serverless.start({"handler": handler})
