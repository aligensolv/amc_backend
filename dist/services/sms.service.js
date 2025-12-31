"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.smsService = exports.SMSServiceError = exports.SMSProvider = exports.SMSService = void 0;
const logger_1 = __importDefault(require("../core/utils/logger"));
/**
 * SMS service for sending text messages
 */
class SMSService {
    static instance;
    provider;
    config;
    client;
    constructor(config) {
        this.config = config || this.getDefaultConfig();
        this.provider = this.config.provider || SMSProvider.TWILIO;
        this.initializeClient();
    }
    /**
     * Get singleton instance of SMSService
     */
    static getInstance(config) {
        if (!SMSService.instance) {
            SMSService.instance = new SMSService(config);
        }
        return SMSService.instance;
    }
    /**
     * Initialize SMS client based on provider
     */
    initializeClient() {
        try {
            switch (this.provider) {
                case SMSProvider.TWILIO:
                    // In production, you'd import Twilio SDK
                    // const twilio = require('twilio');
                    // this.client = twilio(this.config.twilio?.accountSid, this.config.twilio?.authToken);
                    this.client = this.createMockTwilioClient();
                    break;
                case SMSProvider.AWS_SNS:
                    // AWS SNS configuration would go here
                    this.client = this.createMockSNSClient();
                    break;
                case SMSProvider.MESSAGEBIRD:
                    // MessageBird configuration would go here
                    this.client = this.createMockMessageBirdClient();
                    break;
                default:
                    throw new Error(`Unknown SMS provider: ${this.provider}`);
            }
            logger_1.default.info(`SMS service initialized with provider: ${this.provider}`);
        }
        catch (error) {
            logger_1.default.error('Failed to initialize SMS service:', error);
            throw new SMSServiceError('SMS service initialization failed', error);
        }
    }
    /**
     * Send an SMS message
     * @param to Recipient phone number
     * @param message Message content
     * @param options Additional options
     */
    async send(to, message, options) {
        const phoneNumber = this.formatPhoneNumber(to);
        if (!this.validatePhoneNumber(phoneNumber)) {
            throw new SMSServiceError(`Invalid phone number: ${to}`);
        }
        if (message.length > 1600) {
            throw new SMSServiceError('Message too long (max 1600 characters)');
        }
        try {
            let result;
            switch (this.provider) {
                case SMSProvider.TWILIO:
                    result = await this.sendViaTwilio(phoneNumber, message, options);
                    break;
                case SMSProvider.AWS_SNS:
                    result = await this.sendViaSNS(phoneNumber, message, options);
                    break;
                case SMSProvider.MESSAGEBIRD:
                    result = await this.sendViaMessageBird(phoneNumber, message, options);
                    break;
            }
            logger_1.default.info(`SMS sent successfully to ${phoneNumber}`, {
                messageId: result.messageId,
                provider: this.provider,
            });
            return {
                success: true,
                messageId: result.messageId,
                to: phoneNumber,
                status: result.status,
                segments: Math.ceil(message.length / 160),
            };
        }
        catch (error) {
            logger_1.default.error('Failed to send SMS:', error);
            throw new SMSServiceError('Failed to send SMS', error);
        }
    }
    /**
     * Send OTP (One-Time Password) via SMS
     * @param to Recipient phone number
     * @param otp OTP code
     * @param options OTP options
     */
    async sendOTP(to, otp, options) {
        const { appName = 'Our App', expiryMinutes = 10, template, } = options || {};
        let message;
        if (template) {
            message = template
                .replace('{{otp}}', otp)
                .replace('{{appName}}', appName)
                .replace('{{expiry}}', expiryMinutes.toString());
        }
        else {
            message = `Your ${appName} verification code is: ${otp}. This code will expire in ${expiryMinutes} minutes. Do not share this code with anyone.`;
        }
        return this.send(to, message, {
            priority: 'high',
            type: 'transactional',
        });
    }
    /**
     * Send bulk SMS messages
     * @param recipients List of recipients
     * @param message Message content
     */
    async sendBulk(recipients, message, options) {
        const results = [];
        const failed = [];
        for (const recipient of recipients) {
            try {
                const result = await this.send(recipient, message, options);
                results.push(result);
            }
            catch (error) {
                failed.push({
                    phone: recipient,
                    error: error instanceof Error ? error.message : 'Unknown error',
                });
            }
        }
        return {
            sent: results.length,
            failed: failed.length,
            failures: failed,
            results,
        };
    }
    /**
     * Check SMS delivery status
     * @param messageId Message ID
     */
    async checkStatus(messageId) {
        try {
            // Implementation would depend on provider
            // This is a mock implementation
            return {
                messageId,
                status: 'delivered',
                deliveredAt: new Date(),
                errorCode: null,
                errorMessage: null,
            };
        }
        catch (error) {
            logger_1.default.error('Failed to check SMS status:', error);
            throw new SMSServiceError('Failed to check SMS status', error);
        }
    }
    /**
     * Format phone number to E.164 format
     */
    formatPhoneNumber(phone) {
        // Remove all non-numeric characters
        let cleaned = phone.replace(/\D/g, '');
        // Add country code if not present (assuming US for example)
        if (!cleaned.startsWith('1') && cleaned.length === 10) {
            cleaned = '1' + cleaned;
        }
        return '+' + cleaned;
    }
    /**
     * Validate phone number format
     */
    validatePhoneNumber(phone) {
        // Basic E.164 format validation
        const e164Regex = /^\+[1-9]\d{1,14}$/;
        return e164Regex.test(phone);
    }
    // Provider-specific sending methods (mock implementations)
    async sendViaTwilio(to, message, options) {
        // Mock implementation
        return {
            messageId: `twilio_${Date.now()}`,
            status: 'sent',
        };
    }
    async sendViaSNS(to, message, options) {
        // Mock implementation
        return {
            messageId: `sns_${Date.now()}`,
            status: 'sent',
        };
    }
    async sendViaMessageBird(to, message, options) {
        // Mock implementation
        return {
            messageId: `mb_${Date.now()}`,
            status: 'sent',
        };
    }
    // Mock client creators
    createMockTwilioClient() {
        return { messages: { create: async () => ({ sid: 'mock_sid' }) } };
    }
    createMockSNSClient() {
        return { publish: async () => ({ MessageId: 'mock_id' }) };
    }
    createMockMessageBirdClient() {
        return { messages: { create: async () => ({ id: 'mock_id' }) } };
    }
    getDefaultConfig() {
        return {
            provider: SMSProvider.TWILIO,
            twilio: {
                accountSid: process.env.TWILIO_ACCOUNT_SID || '',
                authToken: process.env.TWILIO_AUTH_TOKEN || '',
                fromNumber: process.env.TWILIO_PHONE_NUMBER || '',
            },
        };
    }
}
exports.SMSService = SMSService;
// Types and Interfaces
var SMSProvider;
(function (SMSProvider) {
    SMSProvider["TWILIO"] = "twilio";
    SMSProvider["AWS_SNS"] = "aws-sns";
    SMSProvider["MESSAGEBIRD"] = "messagebird";
    SMSProvider["VONAGE"] = "vonage";
})(SMSProvider || (exports.SMSProvider = SMSProvider = {}));
class SMSServiceError extends Error {
    cause;
    constructor(message, cause) {
        super(message);
        this.cause = cause;
        this.name = 'SMSServiceError';
    }
}
exports.SMSServiceError = SMSServiceError;
// Export singleton instance
exports.smsService = SMSService.getInstance();
/**
 * Example usage:
 *
 * import { smsService } from '@/services/sms';
 *
 * // Send OTP
 * await smsService.sendOTP('+1234567890', '123456', {
 *   appName: 'MyApp',
 *   expiryMinutes: 5
 * });
 *
 * // Send regular SMS
 * await smsService.send('+1234567890', 'Your order has been shipped!');
 *
 * // Send bulk SMS
 * const result = await smsService.sendBulk(
 *   ['+1234567890', '+0987654321'],
 *   'Limited time offer! Get 20% off today.'
 * );
 */
