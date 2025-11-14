import { Client } from "@xmtp/xmtp-js";
import { ethers } from "ethers";

async function connectAndSend() {
  if (!window.ethereum) {
    alert("تأكد من تثبيت MetaMask!");
    return;
  }

  // طلب الوصول إلى الحسابات
  await window.ethereum.request({ method: "eth_requestAccounts" });

  // تهيئة الموفر والموقّع
  const provider = new ethers.providers.Web3Provider(window.ethereum);
  const signer = provider.getSigner();

  // إنشاء عميل XMTP
  const client = await Client.create(signer);

  // افتح محادثة مع العنوان الذي تريده
  const conversation = await client.conversations.newConversation("0xeea5b26b94e4e5ba416c9725e51ab755e2dde107");

  // إرسال رسالة مشفرة
  await conversation.send("مرحباً، هذه رسالة من تطبيقك المرتبط بمحفظتك!");

  console.log("تم إرسال الرسالة بنجاح");
}

connectAndSend();

