import random
import base64
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

characters = range(32, 256)

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)

class EncryptRequest(BaseModel):
    text: str

class DecryptRequest(BaseModel):
    text: str
    key: str

def keygen(new_characters, shift):
    keyList = []
    for e in new_characters:
        e *= shift
        e = hex(e)
        keyList.append(e)
    keyList.append(hex(shift))
    key ="".join(map(str, keyList))
    return key

def encrypt_text(text: str):
    shift = random.randint(1, 224)
    new_characters = random.sample(characters, 224)
    newText = ""
    for c in text:
        nc = ord(c)
        if nc in characters:
            nc += shift
            if(nc > 255):
                nc -= 224
            newText += chr(new_characters[characters.index(nc)])
        else:
            newText += chr(nc)
    key = keygen(new_characters, shift)

    return base64.b64encode(newText.encode("latin-1")).decode(), key

def decrypt_text(key, text):
    newText = ""
    n = 4
    hexList = [key[i:i+n] for i in range(0, len(key), n)]
    joined ="".join(hexList)
    parts = joined.split("0x")
    keyList = [int(p, 16) for p in parts if p]
    shift = keyList[-1]
    new_characters = [int(e/shift) for e in keyList]
    text = base64.b64decode(text).decode("latin-1")
    for c in text:
        nc = ord(c)
        if nc in new_characters:
            nc = (characters[new_characters.index(nc)])
            nc -= shift
            if nc < 32:
                nc += 224
            newText += chr(nc)
    return newText

@app.post("/encrypt")
def encrypt (req: EncryptRequest):
    try:
        
        encrypted, key = encrypt_text(req.text)
    except UnicodeEncodeError:
        raise HTTPException(400, "Not Supported Characters in the Text")
    return {"encrypted": encrypted, "key": key}

@app.post("/decrypt")
def decrypt(req: DecryptRequest):
    try:
        return {"decrypted": decrypt_text(req.key, req.text)}
    except Exception:
        raise HTTPException(400, "Text or Key is not valid")

